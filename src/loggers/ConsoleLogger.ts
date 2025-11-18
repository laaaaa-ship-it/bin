import { Logger } from '../types/types';

export class ConsoleLogger implements Logger {
  log(type: string, message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${type}] ${timestamp} → ${message}`);
  }
}
