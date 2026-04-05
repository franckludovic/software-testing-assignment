const {
  calculateAverage,
  assignLetterGrade,
  isPassing,
    calculateGPA,
} = require("./gradeManager");

describe("Grade Manager", () => {
  test("calculates average correctly", () => {
    expect(calculateAverage([80, 90, 100])).toBe(90);
  });

  test("throws error for empty array", () => {
    expect(() => calculateAverage([])).toThrow(
      "Grades must be a non-empty array",
    );
  });

  test("assigns correct letter grade", () => {
    expect(assignLetterGrade(95)).toBe("A");
    expect(assignLetterGrade(85)).toBe("B");
    expect(assignLetterGrade(75)).toBe("C");
    expect(assignLetterGrade(65)).toBe("D");
    expect(assignLetterGrade(50)).toBe("F");
  });

  test("checks passing status", () => {
    expect(isPassing(70)).toBe(true);
    expect(isPassing(59)).toBe(false);
  });

  // Wrote a new test case for calculating GPA based on letter grades before the function following TDD principles.
  // The function calculateGPA is not yet implemented in gradeManager.js, but the test case is written to define the expected behavior of the function. 
  // Once the test case is run, it will fail since calculateGPA does not exist, prompting the implementation of the function to pass the test.
  test("calculates GPA from grades", () => {
    expect(calculateGPA([95, 85, 75, 65])).toBeCloseTo(2.5);
  });
});
