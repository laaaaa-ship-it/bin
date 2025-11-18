import * as fs from 'fs';
import { Mail } from '../types/types';

export function readMails(directory: string): Mail[] {
  try {
    if (!fs.existsSync(directory)) {
      throw new Error(`Directory not found: ${directory}`);
    }

    const files = fs.readdirSync(directory);
    const mails: Mail[] = [];

    for (const file of files) {
      if (!file.endsWith('.json')) continue;

      const filePath = `${directory}/${file}`;
      const content = fs.readFileSync(filePath, 'utf-8');
      const mail = JSON.parse(content);

      // Validate mail structure
      if (!mail.from || !mail.to || !mail.subject || !mail.body) {
        throw new Error(`Invalid mail structure in ${file}`);
      }

      mails.push(mail);
    }

    return mails;
  } catch (error) {
    throw error;
  }
}
