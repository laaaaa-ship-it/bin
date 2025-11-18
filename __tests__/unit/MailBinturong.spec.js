const { MailBinturong } = require('../../src/modules/MailBinturong');

jest.mock('../../src/modules/readMails', () => ({
  readMails: jest.fn(),
}));
jest.mock('../../src/modules/filterMails', () => ({
  filterMails: jest.fn(),
}));

const { readMails } = require('../../src/modules/readMails');
const { filterMails } = require('../../src/modules/filterMails');

describe('MailBinturong', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('send method should work', async () => {
    const mockTransport = {
      send: jest.fn().mockResolvedValue({ status: 'ok' }),
    };
    const mockLogger = { log: jest.fn() };

    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger,
    });

    const result = await client.send('test@test.com', 'Test Subject', 'Test Body');
    expect(result.status).toBe('ok');
  });

  test('readInbox should call readMails', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    const mockMails = [{ subject: 'Test Mail' }];

    readMails.mockReturnValue(mockMails);

    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger,
    });

    const result = client.readInbox('./test-dir');
    expect(readMails).toHaveBeenCalledWith('./test-dir');
    expect(result).toEqual(mockMails);
  });

  test('search should call filterMails', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    const mockMails = [{ subject: 'Hello' }, { subject: 'World' }];
    const filteredMails = [{ subject: 'Hello' }];

    filterMails.mockReturnValue(filteredMails);

    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger,
    });

    const criteria = (mail) => mail.subject === 'Hello';
    const result = client.search(mockMails, criteria);
    expect(filterMails).toHaveBeenCalledWith(mockMails, criteria);
    expect(result).toEqual(filteredMails);
  });
});
