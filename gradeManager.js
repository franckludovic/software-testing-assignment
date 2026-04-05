function calculateAverage(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array");
  }
  const sum = grades.reduce((acc, g) => acc + g, 0);
  return sum / grades.length;
}

function assignLetterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function isPassing(score) {
  return score >= 60;
}

// implementing the calculateGPA function based on the test case written in gradeManager.test.js, following TDD principles. 
// It was written after the test was failed due to the absence of the calculateGPA function, 
// and now it should pass the test case successfully.

function calculateGPA(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array");
  }

  const totalPoints = grades.reduce((sum, grade) => {
    const letter = assignLetterGrade(grade);
    const point = letter === "A" ? 4 : letter === "B" ? 3 : letter === "C" ? 2 : letter === "D" ? 1 : 0;
    return sum + point;
  }, 0);

  return totalPoints / grades.length;
}


module.exports = { calculateAverage, assignLetterGrade, isPassing, calculateGPA };
