import { DeviceFactory } from '../factory/DeviceFactory';
import { IDevice } from '../devices/IDevice';

export class FacilityControlCenter {
  private static instance: FacilityControlCenter;
  private devices: Map<string, IDevice> = new Map();

  private constructor() {
    // Initialize default devices
    this.addDevice('MeetingRoom1-Light', 'Light');
    this.addDevice('MeetingRoom1-AC', 'AC');
    this.addDevice('MeetingRoom1-Door', 'DoorLock');
  }

  public static getInstance(): FacilityControlCenter {
    if (!FacilityControlCenter.instance) {
      FacilityControlCenter.instance = new FacilityControlCenter();
    }
    return FacilityControlCenter.instance;
  }

  addDevice(name: string, type: string) {
    const device = DeviceFactory.createDevice(type, name);
    this.devices.set(name, device);
  }

  getDevice(name: string): IDevice | undefined {
    return this.devices.get(name);
  }

  getAllDevices(): IDevice[] {
    return Array.from(this.devices.values());
  }
}
