setup: install
	npx simple-git-hooks

install:
	npm ci

test:
	npm test

lint:
	npx eslint .

lint-fix:
	npx eslint . --fix

update-deps:
	npx ncu -u

test-steps:
	node --test --test-name-pattern step1
	node --test --test-name-pattern step2
	node --test --test-name-pattern step3
	node --test --test-name-pattern step4

test-step:
	node --test --test-name-pattern step$(STEP)

meta-test:
	# Run meta tests which verify student's tests and test coverage
	# Use --runTestsByPath to force running even if jest config restricts matches
	npx jest --runTestsByPath __tests__/meta/studentTests.spec.js --runInBand