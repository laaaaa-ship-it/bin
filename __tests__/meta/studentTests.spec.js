const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

describe('Student Tests Verification', () => {
  jest.setTimeout(20000);
  const studentTestsPath = path.resolve(__dirname, '../unit');

  test('All student tests should pass', (done) => {
    const jestCommand = `npx jest ${studentTestsPath} --json --outputFile=__tests__/student-test-results.json --runInBand --passWithNoTests`;
    exec(jestCommand, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error executing tests: ${stderr}`);
        done(error);
        return;
      }

      const resultsPath = path.resolve(__dirname, '../student-test-results.json');
      if (!fs.existsSync(resultsPath)) {
        done(new Error('student-test-results.json not found'));
        return;
      }

      const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
      const failedTests = results.testResults.filter((test) => test.status === 'failed');
      expect(failedTests.length).toBe(0);

      done();
    });
  });

  test('Student tests should cover required scenarios', () => {
    // Look for keywords in titles instead of exact sentences
    const requiredKeywords = [
      'send',
      'read',
      'filter',
    ];

    const results = JSON.parse(fs.readFileSync(path.resolve(
      __dirname,
      '../student-test-results.json',
    ), 'utf8'));
    // eslint-disable-next-line
    const testTitles = results.testResults.flatMap((test) => test.assertionResults.map((assertion) => assertion.title));

    requiredKeywords.forEach((kw) => {
      const match = testTitles.some((t) => t.toLowerCase().includes(kw));
      expect(match).toBe(true);
    });
  });
});
