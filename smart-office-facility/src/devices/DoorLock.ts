import { IDevice } from './IDevice';

export class DoorLock implements IDevice {
  name: string;
  status: string = 'LOCKED';

  constructor(name: string) {
    this.name = name;
  }

  on(): void {
    this.status = 'UNLOCKED';
    console.log(`🔓 ${this.name} UNLOCKED`);
  }
  off(): void {
    this.status = 'LOCKED';
    console.log(`🔒 ${this.name} LOCKED`);
  }
}
