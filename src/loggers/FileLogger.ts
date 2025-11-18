import * as fs from 'fs';
import { Logger } from '../types/types';

export class FileLogger implements Logger {
  constructor(private filePath: string) {}

  log(type: string, message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${type}] ${timestamp} → ${message}\n`;

    try {
      fs.appendFileSync(this.filePath, logEntry, 'utf-8');
    } catch (error) {
      console.error('Failed to write log:', error);
    }
  }
}
