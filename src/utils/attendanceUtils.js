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
