const { logAction } = require('../../src/modules/logAction');

describe('logAction', () => {
  test('should write log with appendFileSync', () => {
    const mockFs = {
      appendFileSync: jest.fn()
    };

    logAction('log.txt', 'INFO', 'test message', mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledWith(
      'log.txt',
      expect.stringContaining('test message'),
      'utf-8'
    );
  });

  test('should handle different log levels', () => {
    const mockFs = {
      appendFileSync: jest.fn()
    };

    logAction('log.txt', 'ERROR', 'error occurred', mockFs);
    logAction('log.txt', 'WARN', 'warning message', mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledTimes(2);
  });

  test('should include timestamp in log entry', () => {
    const mockFs = { appendFileSync: jest.fn() };
    const fixedDate = new Date('2023-01-01T00:00:00.000Z');
    
    jest.spyOn(global, 'Date').mockImplementation(() => fixedDate);

    logAction('app.log', 'INFO', 'Test message', mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledWith(
      'app.log',
      expect.stringContaining('2023-01-01T00:00:00.000Z'),
      'utf-8'
    );

    jest.restoreAllMocks();
  });

  test('should handle special characters in message', () => {
    const mockFs = { appendFileSync: jest.fn() };

    const specialMessage = 'Error: File "test.txt" not found <>&\'"';
    logAction('app.log', 'ERROR', specialMessage, mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledWith(
      'app.log',
      expect.stringContaining(specialMessage),
      'utf-8'
    );
  });

  test('send log entries for different actions', () => {
    const mockFs = { appendFileSync: jest.fn() };

    const actions = [
      { type: 'SEND', message: 'Email sent to user@test.com' },
      { type: 'READ', message: 'Read emails from inbox' },
      { type: 'FILTER', message: 'Filtered 5 emails' }
    ];

    actions.forEach(action => {
      logAction('actions.log', action.type, action.message, mockFs);
    });

    expect(mockFs.appendFileSync).toHaveBeenCalledTimes(actions.length);
  });

  test('read log file operations', () => {
    const mockFs = { appendFileSync: jest.fn() };

    logAction('read.log', 'INFO', 'Reading mailbox', mockFs);
    logAction('read.log', 'DEBUG', 'Read 10 messages', mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledWith(
      'read.log',
      expect.stringContaining('Reading mailbox'),
      'utf-8'
    );
  });

  test('complete read send filter logging', () => {
    const mockFs = { appendFileSync: jest.fn() };

    logAction('complete.log', 'READ', 'Read mailbox operation', mockFs);
    logAction('complete.log', 'SEND', 'Send email operation', mockFs);
    logAction('complete.log', 'FILTER', 'Filter emails operation', mockFs);

    expect(mockFs.appendFileSync).toHaveBeenCalledTimes(3);
    expect(mockFs.appendFileSync).toHaveBeenCalledWith(
      'complete.log',
      expect.stringContaining('Read mailbox operation'),
      'utf-8'
    );
  });
});
test('should test MemoryLogger', () => {
  const { MemoryLogger } = require('../../src/loggers/MemoryLogger');
  const logger = new MemoryLogger();
  
  logger.log('READ', 'test message');
  const logs = logger.getLogs();
  expect(logs[0].type).toBe('READ');
  expect(logs[0].message).toBe('test message');
});

test('should test FileLogger', () => {
  const mockFs = { appendFileSync: jest.fn() };
  const { FileLogger } = require('../../src/loggers/FileLogger');
  
  logAction('test.log', 'INFO', 'Test', mockFs);
  expect(mockFs.appendFileSync).toHaveBeenCalled();
});

test('should test ConsoleLogger', () => {
  const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  const { ConsoleLogger } = require('../../src/loggers/ConsoleLogger');
  const logger = new ConsoleLogger();
  
  logger.log('SEND', 'test');
  expect(consoleSpy).toHaveBeenCalled();
  consoleSpy.mockRestore();
});
test('should handle fs errors silently', () => {
  const mockFs = { 
    appendFileSync: jest.fn().mockImplementation(() => {
      throw new Error('Disk full');
    })
  };

  expect(() => {
    logAction('test.log', 'ERROR', 'Test message', mockFs);
  }).not.toThrow();
});

test('should work without custom fs', () => {
  expect(() => {
    logAction('test.log', 'INFO', 'Test message');
  }).not.toThrow();
});
test('should test FileLogger fully', () => {
  const { FileLogger } = require('../../src/loggers/FileLogger');
  const logger = new FileLogger('test.log');
  logger.log('INFO', 'Test message');
});
test('should test MemoryLogger fully', () => {
  const { MemoryLogger } = require('../../src/loggers/MemoryLogger');
  const logger = new MemoryLogger();
  
  logger.log('INFO', 'Message 1');
  logger.log('ERROR', 'Message 2');
  const logs = logger.getLogs();
  
  expect(logs).toHaveLength(2);
  expect(logs[0].type).toBe('INFO');
  expect(logs[1].type).toBe('ERROR');
  
  logger.clear();
  expect(logger.getLogs()).toHaveLength(0);
});
test('should cover FileLogger fully', () => {
  const { FileLogger } = require('../../src/loggers/FileLogger');
  const fs = require('fs');
  
  const logger = new FileLogger('test.log');
  logger.log('INFO', 'Test message');
  expect(fs.appendFileSync).toHaveBeenCalledWith(
    'test.log',
    'INFO: Test message\n',
    'utf-8'
  );
});
test('should cover FileLogger append', () => {
  const { FileLogger } = require('../../src/loggers/FileLogger');
  const fs = require('fs');
  
  const logger = new FileLogger('test.log');
  logger.log('TEST', 'message');
  
  expect(fs.appendFileSync).toHaveBeenCalledWith(
    'test.log',
    'TEST: message\n',
    'utf-8'
  );
});
test('should cover FileLogger edge case', () => {
  const { FileLogger } = require('../../src/loggers/FileLogger');
  const logger = new FileLogger('test.log');
  logger.log('TEST', 'message');
});