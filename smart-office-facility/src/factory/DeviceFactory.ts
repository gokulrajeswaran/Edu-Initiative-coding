import { IDevice } from '../devices/IDevice';
import { Light } from '../devices/Light';
import { AC } from '../devices/AC';
import { DoorLock } from '../devices/DoorLock';

export class DeviceFactory {
  static createDevice(type: string, name: string): IDevice {
    switch (type) {
      case 'Light':
        return new Light(name);
      case 'AC':
        return new AC(name);
      case 'DoorLock':
        return new DoorLock(name);
      default:
        throw new Error(`Unknown device type: ${type}`);
    }
  }
}
