export function calculateAttendancePercentage(attendedDays, totalDays) {
  if (totalDays === 0) {
    return 0;
  }
  return Math.round((attendedDays / totalDays) * 100);
}

export function isSameDate(dateA, dateB) {
  return dateA === dateB;
}

export function getAttendanceForDate(attendanceRecords, selectedDate) {
  return attendanceRecords.filter((record) => isSameDate(record.date, selectedDate));
}

export function getStudentAttendanceStats(attendanceRecords, studentId) {
  const records = attendanceRecords.filter((r) => r.studentId === studentId);
  const present = records.filter((r) => r.status === "Present").length;
  const total = records.length;
  return {
    present,
    total,
    percentage: total === 0 ? null : Math.round((present / total) * 100),
  };
}
