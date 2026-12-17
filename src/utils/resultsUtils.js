export function formatObtainedMarks(marks) {
  return marks === null || marks === undefined ? "Missing" : marks;
}

export function calculateGrade(obtained, total) {
  if (obtained === null || obtained === undefined || total === 0) {
    return "N/A";
  }
  const pct = (obtained / total) * 100;
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "F";
}
