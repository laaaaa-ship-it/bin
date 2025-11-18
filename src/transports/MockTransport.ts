import { Transport, SendResult } from '../types/types';

export class MockTransport implements Transport {
  constructor(private result: SendResult = { status: 'ok' }) {}

  async send(): Promise<SendResult> {
    return this.result;
  }

  setResult(result: SendResult) {
    this.result = result;
  }
}
