import { IDevice } from './IDevice';

export class Light implements IDevice {
  name: string;
  status: string = 'OFF';

  constructor(name: string) {
    this.name = name;
  }

  on(): void {
    this.status = 'ON';
    console.log(`💡 ${this.name} switched ON`);
  }
  off(): void {
    this.status = 'OFF';
    console.log(`💡 ${this.name} switched OFF`);
  }
}
