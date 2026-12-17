export function searchStudents(students, query) {
  if (!query || query.trim() === "") {
    return {
      results: students,
      message: "",
    };
  }

  const q = query.trim().toLowerCase();
  const matched = students.filter(
    (student) =>
      student.name.toLowerCase().includes(q) ||
      student.rollNumber.toLowerCase().includes(q)
  );

  return {
    results: matched,
    message: matched.length === 0 ? "No matching students found." : "",
  };
}

export function validateNewStudent(formData) {
  if (!formData.name.trim() || !formData.rollNumber.trim()) {
    return "Please enter both Student Name and Roll Number.";
  }
  return "";
}

export function isDuplicateRollNumber(students, rollNumber, excludeId = null) {
  const q = rollNumber.trim().toLowerCase();
  if (!q) return false;
  return students.some(
    (s) => s.rollNumber.trim().toLowerCase() === q && s.id !== excludeId
  );
}

export function createStudentRecord(formData) {
  return {
    id: `stu-${Date.now()}`,
    name: formData.name.trim(),
    rollNumber: formData.rollNumber.trim(),
    studentClass: formData.studentClass || "HSSC-I",
    section: formData.section || "A",
    attendedDays: 0,
    totalDays: 0,
    registeredAt: new Date().toISOString().slice(0, 10),
  };
}

export function sortStudentsByName(students) {
  return [...students].sort((a, b) => a.name.localeCompare(b.name));
}
