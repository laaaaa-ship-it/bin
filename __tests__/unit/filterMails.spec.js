const { filterMails } = require('../../src/modules/filterMails');

describe('filterMails', () => {
  const testMails = [
    {
      id: 1, subject: 'Hello', from: 'alice@test.com', to: 'bob@test.com',
    },
    {
      id: 2, subject: 'Meeting', from: 'bob@test.com', to: 'alice@test.com',
    },
    {
      id: 3, subject: 'Report', from: 'charlie@test.com', to: 'alice@test.com',
    },
  ];

  test('should filter emails by subject', () => {
    const result = filterMails(testMails, (mail) => mail.subject.includes('Hello'));
    expect(result.length).toBe(1);
    expect(result[0].id).toBe(1);
  });

  test('should filter by sender email', () => {
    const result = filterMails(testMails, (mail) => mail.from === 'alice@test.com');
    expect(result.length).toBe(1);
    expect(result[0].id).toBe(1);
  });

  test('should filter by recipient', () => {
    const result = filterMails(testMails, (mail) => mail.to === 'alice@test.com');
    expect(result.length).toBe(2);
  });

  test('should return empty array for no matches', () => {
    const result = filterMails(testMails, (mail) => mail.subject === 'Nonexistent');
    expect(result.length).toBe(0);
  });

  test('should handle empty input array', () => {
    const result = filterMails([], (mail) => mail.subject === 'Test');
    expect(result.length).toBe(0);
  });

  test('should handle complex filter conditions', () => {
    const mails = [
      { subject: 'URGENT: Meeting', from: 'boss@company.com', priority: 'high' },
      { subject: 'Newsletter', from: 'news@company.com', priority: 'low' },
      { subject: 'URGENT: Report', from: 'boss@company.com', priority: 'high' },
    ];

    const result = filterMails(mails, (mail) => mail.subject.includes('URGENT') && mail.priority === 'high');

    expect(result.length).toBe(2);
    expect(result[0].subject).toContain('URGENT');
    expect(result[1].subject).toContain('URGENT');
  });

  test('should preserve original array order', () => {
    const mails = [
      { id: 1, subject: 'A' },
      { id: 2, subject: 'B' },
      { id: 3, subject: 'A' },
    ];

    const result = filterMails(mails, (mail) => mail.subject === 'A');

    expect(result.length).toBe(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(3);
  });

  test('property-based: filter should not modify original array', () => {
    const originalMails = [
      { subject: 'A', read: false },
      { subject: 'B', read: true },
      { subject: 'C', read: false },
    ];

    const originalCopy = [...originalMails];
    const result = filterMails(originalMails, (mail) => !mail.read);

    expect(originalMails).toEqual(originalCopy);
    expect(result.length).toBe(2);
  });

  test('filter should work with different criteria', () => {
    const mails = [
      { subject: 'Hello', from: 'user1@test.com', read: true },
      { subject: 'World', from: 'user2@test.com', read: false },
      { subject: 'Test', from: 'user1@test.com', read: true },
    ];

    const unread = filterMails(mails, (mail) => !mail.read);
    expect(unread.length).toBe(1);
    expect(unread[0].subject).toBe('World');

    const fromUser1 = filterMails(mails, (mail) => mail.from === 'user1@test.com');
    expect(fromUser1.length).toBe(2);
  });

  test('send filter should handle edge cases', () => {
    const emptyResult = filterMails([], () => true);
    expect(emptyResult).toEqual([]);
  });

  test('should throw error for non-array input', () => {
    expect(() => filterMails(null, () => true)).toThrow('Input must be an array');
    expect(() => filterMails('string', () => true)).toThrow('Input must be an array');
    expect(() => filterMails(123, () => true)).toThrow('Input must be an array');
  });

  test('should throw error for non-function filter', () => {
    const mails = [{ subject: 'Test' }];

    expect(() => filterMails(mails, null)).toThrow('Filter must be a function');
    expect(() => filterMails(mails, 'string')).toThrow('Filter must be a function');
  });

  test('read send filter integration', () => {
    const mails = [
      { subject: 'Read This', status: 'unread' },
      { subject: 'Sent Email', status: 'sent' },
      { subject: 'Filter Me', priority: 'high' },
    ];

    const filtered = filterMails(mails, (mail) => mail.status === 'unread' || mail.priority === 'high');

    expect(filtered.length).toBe(2);
    expect(filtered[0].subject).toBe('Read This');
    expect(filtered[1].subject).toBe('Filter Me');
  });
});
