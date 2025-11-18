import { Logger } from '../types/types';

export class MemoryLogger implements Logger {
  private logs: Array<{ type: string; message: string }> = [];

  log(type: string, message: string): void {
    this.logs.push({ type, message });
  }

  getLogs() {
    return [...this.logs];
  }

  clear() {
    this.logs = [];
  }
}
