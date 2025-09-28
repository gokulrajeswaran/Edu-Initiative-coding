import { FacilityControlCenter } from '../services/FacilityControlCenter';

export class CommandProcessor {
  constructor(private facility: FacilityControlCenter) {}

  process(input: string): void {
    const [cmd, ...args] = input.split(' ');

    switch (cmd) {
      case 'help':
        console.log('Commands: on <device>, off <device>, status, help, exit');
        break;
      case 'on': {
        const device = this.facility.getDevice(args[0]);
        if (device) device.on();
        else console.log('Device not found');
        break;
      }
      case 'off': {
        const device = this.facility.getDevice(args[0]);
        if (device) device.off();
        else console.log('Device not found');
        break;
      }
      case 'status':
        this.facility.getAllDevices().forEach(d => {
          console.log(`${d.name}: ${d.status}`);
        });
        break;
      default:
        console.log('Unknown command');
    }
  }
}
