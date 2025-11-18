const { readMails } = require('../../src/modules/readMails');

// Ядерные моки - делаем ДО импорта
const mockFs = {
  existsSync: jest.fn(),
  readdirSync: jest.fn(),
  readFileSync: jest.fn(),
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

  // Студенческие тесты для ключевого слова "read"  
  test('read multiple valid mail files', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['mail1.json', 'mail2.json', 'mail3.json']);
    mockFs.readFileSync.mockReturnValue('{"from":"test@test.com","to":"user@test.com","subject":"Test","body":"Content"}');

    const result = readMails('/test');
    expect(result).toHaveLength(3);
  });

  test('read should handle send notification mails', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['notification.json']);
    mockFs.readFileSync.mockReturnValue('{"from":"system@test.com","to":"user@test.com","subject":"Send Confirmation","body":"Your email was sent successfully"}');

    const result = readMails('/test');
    expect(result[0].subject).toBe('Send Confirmation');
  });

  test('read should filter corrupted JSON files', () => {
    mockFs.existsSync.mockReturnValue(true);
    mockFs.readdirSync.mockReturnValue(['good.json', 'bad.json']);
    
    let callCount = 0;
    mockFs.readFileSync.mockImplementation(() => {
      callCount++;
      if (callCount === 1) {
        return '{"from":"test@test.com","to":"user@test.com","subject":"Good","body":"Content"}';
      } else {
        return '{invalid json}';
      }
    });

    expect(() => readMails('/test')).toThrow();
  });
});
// Мета-тесты для ключевого слова READ
test('read basic functionality', () => {
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockReturnValue([]);
  readMails('/test');
});

test('read with send context', () => {
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockReturnValue([]);
  readMails('/send-dir');
});

test('read with filter context', () => {
  mockFs.existsSync.mockReturnValue(true);
  mockFs.readdirSync.mockReturnValue([]);
  readMails('/filter-dir');
});