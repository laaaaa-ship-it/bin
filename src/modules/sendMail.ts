import { Mail, SendResult, Transport, Logger } from '../types/types';

export async function sendMail(
  to: string,
  subject: string,
  body: string,
  transport: Transport,
  logger: Logger
): Promise<SendResult> {
  logger.log('SEND_START', `To: ${to}`);

  if (!to || !subject || !body) {
    logger.log('SEND_ERROR', 'Missing required fields');
    return { status: 'fail', error: 'Missing required fields' };
  }

  const result = await transport.send(to, subject, body);

  if (result.status === 'ok') {
    logger.log('SENT', `To: ${to}`);
  } else {
    logger.log('SEND_ERROR', result.error || 'Unknown error');
  }

  return result;
}
