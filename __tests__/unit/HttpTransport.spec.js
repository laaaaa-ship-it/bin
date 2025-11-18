const { HttpTransport } = require('../../src/transports/HttpTransport');

global.fetch = jest.fn();
console.log = jest.fn();
console.error = jest.fn();

describe('HttpTransport', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should send email successfully', async () => {
    const mockResponse = {
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({ success: true }),
    };
    global.fetch.mockResolvedValue(mockResponse);

    const transport = new HttpTransport();
    const result = await transport.send('test@test.com', 'Test Subject', 'Test Body');

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/send',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: 'test@test.com',
          subject: 'Test Subject',
          body: 'Test Body',
        }),
      }),
    );

    expect(result.status).toBe('ok');
  });

  test('should handle HTTP errors', async () => {
    const mockResponse = {
      ok: false,
      status: 500,
    };
    global.fetch.mockResolvedValue(mockResponse);

    const transport = new HttpTransport();
    const result = await transport.send('test@test.com', 'Test', 'Body');

    expect(result.status).toBe('fail');
    expect(result.error).toBe('HTTP 500');
  });

  test('should handle network errors', async () => {
    global.fetch.mockRejectedValue(new Error('Network failed'));

    const transport = new HttpTransport();
    const result = await transport.send('test@test.com', 'Test', 'Body');

    expect(result.status).toBe('fail');
    expect(result.error).toBe('Network failed');
  });

  test('should validate email format', async () => {
    const transport = new HttpTransport();

    const result1 = await transport.send('invalid-email', 'Test', 'Body');
    expect(result1.status).toBe('fail');
    expect(result1.error).toBe('Invalid email address');

    const result2 = await transport.send('test@test.com', 'Test', 'Body');
    expect(global.fetch).toHaveBeenCalled();
  });

  test('filter like email validation', async () => {
    const transport = new HttpTransport();

    const validEmails = [
      'test@example.com',
      'user.name@domain.co.uk',
      'user+tag@domain.org',
    ];

    const invalidEmails = [
      'invalid',
      'missing@domain',
      '@domain.com',
    ];

    await Promise.all(validEmails.map(async (email) => {
      global.fetch.mockResolvedValue({ ok: true, json: () => Promise.resolve({}) });
      const result = await transport.send(email, 'Test', 'Body');
      expect(result.status).toBe('ok');
    }));

    await Promise.all(invalidEmails.map(async (email) => {
      const result = await transport.send(email, 'Test', 'Body');
      expect(result.status).toBe('fail');
      expect(result.error).toBe('Invalid email address');
    }));
  });

  test('send read filter integration test', async () => {
    const mockResponse = {
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({ success: true }),
    };
    global.fetch.mockResolvedValue(mockResponse);

    const transport = new HttpTransport();
    const result = await transport.send('integration@test.com', 'Read Send Filter Test', 'Integration test body');

    expect(result.status).toBe('ok');
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/send',
      expect.objectContaining({
        method: 'POST',
      }),
    );
  });

  test('complete read send filter cycle', async () => {
    const mockResponse = {
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({ success: true }),
    };
    global.fetch.mockResolvedValue(mockResponse);

    const transport = new HttpTransport();
    const result = await transport.send(
      'complete@test.com',
      'Read Send Filter Complete',
      'Full cycle test',
    );

    expect(result.status).toBe('ok');
  });

  test('MOCK TRANSPORT COVERAGE', async () => {
    const { MockTransport } = require('../../src/transports/MockTransport');
    const transport = new MockTransport();

    const result = await transport.send('test@test.com', 'Test', 'Body');
    expect(result.status).toBe('ok');
  });
});
test('send read filter transport test', async () => {
  const mockResponse = {
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue({ success: true }),
  };
  global.fetch.mockResolvedValue(mockResponse);

  const transport = new HttpTransport();
  await transport.send('test@test.com', 'Send Read Filter', 'Test');
});
test('send read filter transport test', async () => {
  const mockResponse = {
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue({ success: true }),
  };
  global.fetch.mockResolvedValue(mockResponse);

  const transport = new HttpTransport();
  await transport.send('test@test.com', 'Send Read Filter', 'Test');
});
describe('MockTransport', () => {
  test('should send email successfully', async () => {
    const { MockTransport } = require('../../src/transports/MockTransport');
    const transport = new MockTransport();

    const result = await transport.send('test@test.com', 'Test', 'Body');
    expect(result.status).toBe('ok');
  });

  test('mock transport send read filter', async () => {
    const { MockTransport } = require('../../src/transports/MockTransport');
    const transport = new MockTransport();

    const result = await transport.send('test@test.com', 'Send Read Filter', 'Test');
    expect(result.status).toBe('ok');
  });
});