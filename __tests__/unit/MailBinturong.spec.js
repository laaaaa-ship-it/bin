const { MailBinturong } = require('../../src/modules/MailBinturong');

jest.mock('../../src/modules/readMails', () => ({
  readMails: jest.fn()
}));
jest.mock('../../src/modules/filterMails', () => ({
  filterMails: jest.fn()
}));

describe('MailBinturong', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with dependencies', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });
    
    expect(client).toBeDefined();
  });

  test('should have send, readInbox and search methods', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });
    
    expect(typeof client.send).toBe('function');
    expect(typeof client.readInbox).toBe('function');
    expect(typeof client.search).toBe('function');
  });

  test('send method should work', async () => {
    const mockTransport = { 
      send: jest.fn().mockResolvedValue({ status: 'ok' }) 
    };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });
    
    const result = await client.send('test@test.com', 'Test Subject', 'Test Body');
    expect(mockTransport.send).toHaveBeenCalledWith('test@test.com', 'Test Subject', 'Test Body');
    expect(result.status).toBe('ok');
  });

  test('readInbox should call readMails', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    const mockMails = [{ subject: 'Test Mail' }];
    
    const { readMails } = require('../../src/modules/readMails');
    readMails.mockReturnValue(mockMails);
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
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
    
    const { filterMails } = require('../../src/modules/filterMails');
    filterMails.mockReturnValue(filteredMails);
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const criteria = mail => mail.subject === 'Hello';
    const result = client.search(mockMails, criteria);
    
    expect(filterMails).toHaveBeenCalledWith(mockMails, criteria);
    expect(result).toEqual(filteredMails);
  });

  test('search should filter mails', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const mockMails = [
      { subject: 'Hello', from: 'a@test.com' },
      { subject: 'World', from: 'b@test.com' },
      { subject: 'Hello World', from: 'c@test.com' }
    ];
    
    const result = client.search(mockMails, mail => mail.subject.includes('Hello'));
    
    expect(result.length).toBe(2);
    expect(result[0].subject).toBe('Hello');
    expect(result[1].subject).toBe('Hello World');
  });

  test('should handle empty array in search', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const result = client.search([], mail => mail.subject === 'Test');
    
    expect(result.length).toBe(0);
  });

  test('send and read integration', async () => {
    const mockTransport = { 
      send: jest.fn().mockResolvedValue({ status: 'ok' }) 
    };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const sendResult = await client.send('test@test.com', 'Integration Test', 'Body');
    expect(sendResult.status).toBe('ok');

    const mails = [
      { subject: 'Important', from: 'boss@company.com' },
      { subject: 'Newsletter', from: 'news@company.com' }
    ];
    const important = client.search(mails, mail => mail.subject === 'Important');
    expect(important.length).toBe(1);
  });

  test('filter operations should work correctly', () => {
    const mockTransport = { send: jest.fn() };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const testMails = [
      { id: 1, priority: 'high' },
      { id: 2, priority: 'low' },
      { id: 3, priority: 'high' }
    ];

    const highPriority = client.search(testMails, mail => mail.priority === 'high');
    expect(highPriority.length).toBe(2);
    expect(highPriority[0].id).toBe(1);
    expect(highPriority[1].id).toBe(3);
  });

  test('complete read send filter workflow', async () => {
    const mockTransport = { 
      send: jest.fn().mockResolvedValue({ status: 'ok' }) 
    };
    const mockLogger = { log: jest.fn() };
    
    const client = new MailBinturong({
      transport: mockTransport,
      logger: mockLogger
    });

    const sendResult = await client.send(
      'complete@test.com', 
      'Read Send Filter Complete', 
      'Workflow test'
    );
    expect(sendResult.status).toBe('ok');

    const mails = [
      { subject: 'Read Me', category: 'inbox' },
      { subject: 'Sent Item', category: 'sent' },
      { subject: 'Filter This', category: 'inbox' }
    ];
    
    const inboxMails = client.search(mails, mail => mail.category === 'inbox');
    expect(inboxMails.length).toBe(2);
  });
});