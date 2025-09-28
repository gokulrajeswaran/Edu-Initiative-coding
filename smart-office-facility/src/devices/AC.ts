import { IDevice } from './IDevice';

export class AC implements IDevice {
  name: string;
  status: string = 'OFF';

  constructor(name: string) {
    this.name = name;
  }

  on(): void {
    this.status = 'ON';
    console.log(`❄️ ${this.name} turned ON`);
  }
  off(): void {
    this.status = 'OFF';
    console.log(`❄️ ${this.name} turned OFF`);
  }
}
