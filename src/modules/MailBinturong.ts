import { Mail, Transport, Logger } from '../types/types';
import { sendMail } from './sendMail';
import { readMails } from './readMails';
import { filterMails } from './filterMails';

export interface MailBinturongOptions {
  transport: Transport;
  logger: Logger;
}

export class MailBinturong {
  private transport: Transport;
  private logger: Logger;

  constructor(options: MailBinturongOptions) {
    this.transport = options.transport;
    this.logger = options.logger;
  }

  async send(to: string, subject: string, body: string) {
    return sendMail(to, subject, body, this.transport, this.logger);
  }

  readInbox(directory: string): Mail[] {
    return readMails(directory);
  }

  search(mails: Mail[], criteria: (mail: Mail) => boolean): Mail[] {
    return filterMails(mails, criteria);
  }
}
