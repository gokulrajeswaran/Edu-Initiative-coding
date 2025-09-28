export interface IDevice {
  name: string;
  status: string;
  on(): void;
  off(): void;
}
