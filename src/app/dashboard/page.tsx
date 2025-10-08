'use client';
import React, { useEffect, useState } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
  getDocs,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from '@/lib/hooks/use-auth';
import type { Device } from '@/lib/types';
import { AddDeviceDialog } from '@/components/dashboard/add-device-dialog';
import { EmptyState } from '@/components/dashboard/empty-state';
import { DeviceCard } from '@/components/dashboard/device-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user } = useAuth();
  const [devices, setDevices] = useState<Device[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'devices'), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const devicesData: Device[] = [];
      querySnapshot.forEach((doc) => {
        devicesData.push({ id: doc.id, ...doc.data() } as Device);
      });
      setDevices(devicesData.sort((a, b) => a.name.localeCompare(b.name)));
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user) return;
  
    const simulateData = async () => {
      const sensorQuery = query(
        collection(db, 'devices'),
        where('userId', '==', user.uid),
        where('type', 'in', ['temperature_sensor', 'humidity_sensor'])
      );
  
      try {
        const querySnapshot = await getDocs(sensorQuery);
        querySnapshot.forEach(async (document) => {
          const device = { id: document.id, ...document.data() } as Device;
          const deviceRef = doc(db, 'devices', device.id);
          
          let updatePayload: Partial<Device> = { lastUpdated: Date.now() };
  
          if (device.type === 'temperature_sensor') {
            const currentTemp = device.temperature ?? 20;
            const newTemp = currentTemp + (Math.random() - 0.5) * 0.5;
            updatePayload.temperature = parseFloat(newTemp.toFixed(2));
          }
          if (device.type === 'humidity_sensor') {
            const currentHumidity = device.humidity ?? 50;
            const newHumidity = currentHumidity + (Math.random() - 0.5);
            updatePayload.humidity = parseFloat(Math.max(0, Math.min(100, newHumidity)).toFixed(2));
          }
  
          await updateDoc(deviceRef, updatePayload as any);
        });
      } catch (error) {
        console.error("Error simulating data: ", error);
      }
    };
  
    const intervalId = setInterval(simulateData, 5000);
  
    return () => clearInterval(intervalId);
  }, [user]);


  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      );
    }

    if (devices.length === 0) {
      return <EmptyState />;
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {devices.map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline">Your Devices</h1>
        <AddDeviceDialog />
      </div>
      {renderContent()}
    </div>
  );
}
