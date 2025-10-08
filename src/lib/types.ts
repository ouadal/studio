export type DeviceType = 'lamp' | 'temperature_sensor' | 'humidity_sensor';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  userId: string;
  isOn?: boolean;
  temperature?: number;
  humidity?: number;
  lastUpdated: number;
}
