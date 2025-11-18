const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

describe('Student Tests Verification', () => {
  jest.setTimeout(20000);

  test('All student tests should pass', (done) => {
    const jestCommand = 'npx jest __tests__/unit --json --outputFile=./student-test-results.json --runInBand --passWithNoTests';

    exec(jestCommand, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error executing tests: ${stderr}`);
        done(error);
        return;
      }

      const resultsPath = path.resolve('./student-test-results.json');
      if (!fs.existsSync(resultsPath)) {
        done(new Error('student-test-results.json not found'));
        return;
      }

      const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
      const failedTests = results.testResults.filter((test) => test.status === 'failed');

      if (failedTests.length > 0) {
        console.log('Failed tests:', failedTests.map((f) => f.name));
      }

      expect(failedTests.length).toBe(0);
      done();
    });
  });

  test('Student tests should cover required scenarios', () => {
    const requiredKeywords = [
      'send',
      'read',
      'filter',
    ];

    const resultsPath = path.resolve('./student-test-results.json');
    if (!fs.existsSync(resultsPath)) {
      throw new Error('student-test-results.json not found');
    }

    const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
    const testTitles = results.testResults.flatMap(
      (test) => test.assertionResults.map(
        (assertion) => assertion.title,
      ),
    );
    console.log('Required keywords:', requiredKeywords);
    console.log('Test titles:', testTitles);

    requiredKeywords.forEach((kw) => {
      const match = testTitles.some((t) => t.toLowerCase().includes(kw));
      expect(match).toBe(true);
    });
  });
});
