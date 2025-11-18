const { logAction } = require('../../src/modules/logAction');
const { FileLogger } = require('../../src/loggers/FileLogger');

const mockFs = {
  appendFileSync: jest.fn(),
  existsSync: jest.fn(),
  mkdirSync: jest.fn(),
};

jest.mock('fs', () => mockFs);

describe('logAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFs.existsSync.mockReturnValue(true);
  });

  test('should write log', () => {
    logAction('INFO', 'test message');
    expect(mockFs.appendFileSync).toHaveBeenCalled();
  });

  test('send log entries', () => {
    logAction('SEND', 'Email sent');
    expect(mockFs.appendFileSync).toHaveBeenCalled();
  });

  test('read log entries', () => {
    logAction('READ', 'Email read');
    expect(mockFs.appendFileSync).toHaveBeenCalled();
  });

  test('filter log entries', () => {
    logAction('FILTER', 'Email filtered');
    expect(mockFs.appendFileSync).toHaveBeenCalled();
  });
});

describe('FileLogger', () => {
  test('should log messages', () => {
    const logger = new FileLogger('test.log');
    logger.log('INFO', 'Test message');
    expect(mockFs.appendFileSync).toHaveBeenCalledWith('test.log', 'INFO: Test message\n', 'utf-8');
  });
});
// Тесты для ConsoleLogger
describe('ConsoleLogger', () => {
  test('should log to console', () => {
    const { ConsoleLogger } = require('../../src/loggers/ConsoleLogger');
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    const logger = new ConsoleLogger();
    logger.log('INFO', 'Test message');
    
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Test message'));
    consoleSpy.mockRestore();
  });

  test('console send read filter logs', () => {
    const { ConsoleLogger } = require('../../src/loggers/ConsoleLogger');
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    const logger = new ConsoleLogger();
    logger.log('SEND', 'Email sent');
    logger.log('READ', 'Email read');
    logger.log('FILTER', 'Email filtered');
    
    expect(consoleSpy).toHaveBeenCalledTimes(3);
    consoleSpy.mockRestore();
  });
});

// Тесты для MemoryLogger
describe('MemoryLogger', () => {
  test('should store logs in memory', () => {
    const { MemoryLogger } = require('../../src/loggers/MemoryLogger');
    const logger = new MemoryLogger();

    logger.log('INFO', 'Message 1');
    logger.log('ERROR', 'Message 2');
    
    const logs = logger.getLogs();
    expect(logs).toHaveLength(2);
    expect(logs[0].type).toBe('INFO');
    expect(logs[1].type).toBe('ERROR');
  });

  test('should clear logs', () => {
    const { MemoryLogger } = require('../../src/loggers/MemoryLogger');
    const logger = new MemoryLogger();

    logger.log('INFO', 'Test message');
    expect(logger.getLogs()).toHaveLength(1);
    
    logger.clear();
    expect(logger.getLogs()).toHaveLength(0);
  });

  test('memory logger send read filter', () => {
    const { MemoryLogger } = require('../../src/loggers/MemoryLogger');
    const logger = new MemoryLogger();

    logger.log('SEND', 'Send operation');
    logger.log('READ', 'Read operation'); 
    logger.log('FILTER', 'Filter operation');
    
    const logs = logger.getLogs();
    expect(logs).toHaveLength(3);
    expect(logs[0].message).toBe('Send operation');
  });
});