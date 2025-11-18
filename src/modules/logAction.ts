import * as fs from 'fs';
import { Logger } from '../types/types';

export function logAction(
  filePath: string,
  type: string,
  message: string,
  fs_impl?: typeof fs
): void {
  const fileSystem = fs_impl || fs;
  const timestamp = new Date().toISOString();
  const logEntry = `[${type}] ${timestamp} → ${message}\n`;

  try {
    fileSystem.appendFileSync(filePath, logEntry, 'utf-8');
  } catch (error) {
    console.error('Failed to write log:', error);
  }
}
