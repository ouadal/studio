'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import type { Device } from '@/lib/types';
import { Lightbulb, Thermometer, Droplets, Loader2, Edit, Trash2 } from 'lucide-react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import React, { useState } from 'react';

const deviceIcons = {
  lamp: <Lightbulb className="h-6 w-6 text-muted-foreground" />,
  temperature_sensor: (
    <Thermometer className="h-6 w-6 text-muted-foreground" />
  ),
  humidity_sensor: <Droplets className="h-6 w-6 text-muted-foreground" />,
};

const deviceTypeNames = {
  lamp: 'Lamp',
  temperature_sensor: 'Temperature Sensor',
  humidity_sensor: 'Humidity Sensor',
};

export function DeviceCard({ device }: { device: Device }) {
  const { toast } = useToast();
  const [isSwitchLoading, setSwitchLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = async (isOn: boolean) => {
    setSwitchLoading(true);
    const deviceRef = doc(db, 'devices', device.id);
    try {
      await updateDoc(deviceRef, { isOn, lastUpdated: Date.now() });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update device status.',
      });
    } finally {
      setSwitchLoading(false);
    }
  };
  
  const handleDelete = async () => {
    setIsDeleting(true);
    const deviceRef = doc(db, 'devices', device.id);
    try {
      await deleteDoc(deviceRef);
      toast({
        title: 'Device Deleted',
        description: `"${device.name}" has been removed.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete device.',
      });
      setIsDeleting(false);
    }
  };

  const renderContent = () => {
    switch (device.type) {
      case 'lamp':
        return (
          <div className="flex items-center justify-between">
            <span
              className={`font-semibold ${
                device.isOn ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {device.isOn ? 'On' : 'Off'}
            </span>
            {isSwitchLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Switch
                checked={device.isOn}
                onCheckedChange={handleToggle}
                aria-label={`Toggle ${device.name}`}
              />
            )}
          </div>
        );
      case 'temperature_sensor':
        return (
          <p className="text-3xl font-bold text-primary">
            {device.temperature?.toFixed(1) ?? 'N/A'}
            <span className="text-xl font-medium">°C</span>
          </p>
        );
      case 'humidity_sensor':
        return (
          <p className="text-3xl font-bold text-primary">
            {device.humidity?.toFixed(1) ?? 'N/A'}
            <span className="text-xl font-medium">%</span>
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="flex flex-col justify-between transition-all hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <CardTitle className="text-lg">{device.name}</CardTitle>
            <CardDescription>
              <Badge variant="outline">{deviceTypeNames[device.type]}</Badge>
            </CardDescription>
          </div>
          {deviceIcons[device.type]}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col justify-between h-full">
            <div className="mb-4">{renderContent()}</div>
            <div className="text-xs text-muted-foreground mt-2 flex justify-between items-center">
              <span>
                Updated{' '}
                {formatDistanceToNow(new Date(device.lastUpdated), { addSuffix: true })}
              </span>
               <button onClick={handleDelete} disabled={isDeleting} className="text-destructive/70 hover:text-destructive p-1 rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Trash2 className="h-4 w-4"/>}
              </button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
