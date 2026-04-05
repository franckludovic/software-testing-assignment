# Grade Manager Assignment

## Overview
This project demonstrates unit testing, Test-Driven Development (TDD), and code coverage analysis using Jest.

## Assignment Completion

### 1. Write Unit Tests
Created comprehensive test cases in `gradeManager.test.js` covering:
- `calculateAverage()` - validates average calculation and handles empty arrays
- `assignLetterGrade()` - tests letter grade assignments for various scores
- `isPassing()` - checks pass/fail logic
- `calculateGPA()` - tests GPA calculation from grades

### 2. Implement TDD (Test-Driven Development)
Followed TDD principles by:
1. Writing test cases first (in `gradeManager.test.js`)
2. Running tests to see them fail (red phase)
3. Implementing functions in `gradeManager.js` to pass tests (green phase)
4. Refining the implementation based on test expectations

Example: The `calculateGPA()` test expected grade-point averaging (4.0 scale), so the implementation was updated to convert letter grades to points and average them.

### 3. Run Coverage Reports
Executed `npm test` which runs Jest with coverage reporting:
```bash
npm test
```

This generates:
- **lcov-report/** - HTML visual coverage report (open `index.html` to view in browser)
- **coverage-final.json** - Machine-readable coverage data
- **lcov.info** - Coverage data for external tools
- **clover.xml** - Coverage report in Clover XML format

## Test Results
All 5 tests passing
95.65% statement coverage
91.66% branch coverage
100% function coverage

## How to Run
```bash
npm test          # Run tests with coverage report
npm test -- --no-coverage  # Run tests without coverage
```

## Files
- `gradeManager.js` - Main implementation
- `gradeManager.test.js` - Unit tests
- `package.json` - Project configuration
- `coverage/` - Coverage reports (generated after running tests)
