import { Transport, SendResult } from '../types/types';

export class HttpTransport implements Transport {
  async send(to: string, subject: string, body: string): Promise<SendResult> {
    if (!this.isValidEmail(to)) {
      return { status: 'fail', error: 'Invalid email address' };
    }

    try {
      const url = 'http://localhost:3000/send';
      console.log(`[DEBUG] Sending request to ${url} with payload:`, { to, subject, body });

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to,
          subject,
          body,
        }),
      });

      console.log(`[DEBUG] Response status: ${response.status}`);

      if (!response.ok) {
        return { status: 'fail', error: `HTTP ${response.status}` };
      }

      const result = await response.json();
      console.log(`[DEBUG] Response body:`, result);

      return { status: 'ok' };
    } catch (error) {
      console.error(`[ERROR] Fetch failed:`, error);
      return {
        status: 'fail',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
