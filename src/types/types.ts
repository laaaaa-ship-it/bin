export interface Mail {
  from: string;
  to: string;
  subject: string;
  body: string;
}

export interface SendResult {
  status: 'ok' | 'fail';
  error?: string;
}

export interface Transport {
  send(to: string, subject: string, body: string): Promise<SendResult>;
}

export interface Logger {
  log(type: string, message: string): void;
}

export type FilterFn = (mail: Mail) => boolean;
