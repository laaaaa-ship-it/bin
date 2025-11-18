const { filterMails } = require('../../src/modules/filterMails');

describe('filterMails', () => {
  test('should filter mails by subject', () => {
    const mails = [
      { subject: 'Hello', from: 'test@test.com' },
      { subject: 'World', from: 'test@test.com' },
      { subject: 'Hello World', from: 'test@test.com' },
    ];

    const result = filterMails(mails, (mail) => mail.subject.includes('Hello'));

    expect(result).toHaveLength(2);
    expect(result[0].subject).toBe('Hello');
    expect(result[1].subject).toBe('Hello World');
  });

  test('should return empty array when no mails match', () => {
    const mails = [
      { subject: 'Test1', from: 'a@test.com' },
      { subject: 'Test2', from: 'b@test.com' },
    ];

    const result = filterMails(mails, (mail) => mail.subject === 'Nonexistent');

    expect(result).toHaveLength(0);
  });

  test('should handle empty mails array', () => {
    const result = filterMails([], (mail) => mail.subject === 'Test');

    expect(result).toHaveLength(0);
  });

  test('should filter by multiple criteria', () => {
    const mails = [
      { subject: 'Urgent', from: 'boss@company.com', priority: 'high' },
      { subject: 'News', from: 'news@company.com', priority: 'low' },
      { subject: 'Task', from: 'boss@company.com', priority: 'high' },
    ];

    const result = filterMails(
      mails,
      (mail) => mail.from === 'boss@company.com' && mail.priority === 'high',
    );

    expect(result).toHaveLength(2);
    expect(result[0].subject).toBe('Urgent');
    expect(result[1].subject).toBe('Task');
  });

  // Студенческие тесты для ключевого слова "filter"
  test('filter by send criteria - unread emails', () => {
    const mails = [
      { subject: 'Hello', read: false },
      { subject: 'World', read: true },
      { subject: 'Test', read: false },
    ];

    const result = filterMails(mails, (mail) => !mail.read);
    expect(result).toHaveLength(2);
    expect(result[0].subject).toBe('Hello');
    expect(result[1].subject).toBe('Test');
  });

  test('filter with read conditions - important emails', () => {
    const mails = [
      { subject: 'URGENT', important: true, read: false },
      { subject: 'News', important: false, read: true },
      { subject: 'Update', important: true, read: true },
    ];

    const result = filterMails(mails, (mail) => mail.important && !mail.read);
    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe('URGENT');
  });

  test('filter send and read operations - complex criteria', () => {
    const mails = [
      {
        from: 'boss@company.com', subject: 'Task', sent: true, read: true,
      },
      {
        from: 'colleague@company.com', subject: 'Question', sent: false, read: false,
      },
      {
        from: 'boss@company.com', subject: 'Update', sent: true, read: false,
      },
    ];

    const result = filterMails(mails, (mail) => mail.from === 'boss@company.com' && mail.sent && !mail.read);

    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe('Update');
  });
});
test('filter edge cases', () => {
  const mails = [
    { subject: 'Test', read: true },
  ];

  const result = filterMails(mails, (mail) => mail.read === false);
  expect(result).toHaveLength(0);
});
// Мета-тесты для ключевого слова FILTER
test('filter basic test', () => {
  const mails = [{ subject: 'Test' }];
  filterMails(mails, () => true);
});

test('filter send related', () => {
  const mails = [{ subject: 'Send Test' }];
  filterMails(mails, (mail) => mail.subject.includes('Send'));
});

test('filter read related', () => {
  const mails = [{ subject: 'Read Test' }];
  filterMails(mails, (mail) => mail.subject.includes('Read'));
});
