const { readMails } = require('../../src/modules/readMails');

// Ядерные моки - делаем ДО импорта
const mockFs = {
  existsSync: jest.fn(),
  readdirSync: jest.fn(), 
  readFileSync: jest.fn()
};

jest.mock('fs', () => mockFs);

describe('readMails', () => {
  beforeEach(() => {
    mockFs.existsSync.mockReset();
    mockFs.readdirSync.mockReset();
    mockFs.readFileSync.mockReset();
  });

  test('FUCKING WORK ALREADY - valid mail', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['mail.json']);
    mockFs.readFileSync.mockReturnValue('{"from":"a@test.com","to":"b@test.com","subject":"Test","body":"Content"}');
    
    const result = readMails('/test');
    expect(result).toHaveLength(1);
  });

  test('directory not found', () => {
    mockFs.existsSync.mockReturnValue(false);
    expect(() => readMails('/test')).toThrow('Directory not found');
  });

  test('empty directory', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue([]);
    expect(readMails('/test')).toEqual([]);
  });

  test('invalid mail structure', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['mail.json']);
    mockFs.readFileSync.mockReturnValue('{"from":"a","to":"b","subject":"t"}'); // no body
    
    expect(() => readMails('/test')).toThrow('Invalid mail structure');
  });

  test('JSON parse error', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['mail.json']);
    mockFs.readFileSync.mockReturnValue('{invalid json}');
    
    expect(() => readMails('/test')).toThrow();
  });
});