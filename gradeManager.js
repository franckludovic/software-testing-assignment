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

module.exports = { calculateAverage, assignLetterGrade, isPassing };
