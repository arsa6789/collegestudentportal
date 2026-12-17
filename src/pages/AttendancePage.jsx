import { useState } from "react";
import { calculateAttendancePercentage, getAttendanceForDate } from "../utils/attendanceUtils";

export default function AttendancePage({ students, attendance, onMarkAttendance }) {
  const [selectedDate, setSelectedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  const recordsForDate = getAttendanceForDate(attendance, selectedDate);
  const recordByStudentId = new Map(recordsForDate.map((r) => [r.studentId, r]));

  const presentCount = recordsForDate.filter((r) => r.status === "Present").length;
  const absentCount = recordsForDate.filter((r) => r.status === "Absent").length;
  // Attendance Rate = Present / total enrolled students (not just the ones already marked).
  const attendanceRate = calculateAttendancePercentage(presentCount, students.length);

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="page-intro">
          <div>
            <h2>Daily Attendance</h2>
            <p className="section-desc">
              Review and mark Present or Absent status for each student by date.
            </p>
          </div>

          <div className="date-control">
            <label htmlFor="attendance-date">Select Date</label>
            <input
              id="attendance-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
        </div>

        <div className="summary-strip">
          <div className="summary-chip">
            <span>Recorded</span>
            <strong>{recordsForDate.length}</strong>
          </div>
          <div className="summary-chip chip-green">
            <span>Present</span>
            <strong>{presentCount}</strong>
          </div>
          <div className="summary-chip chip-red">
            <span>Absent</span>
            <strong>{absentCount}</strong>
          </div>
          <div className="summary-chip">
            <span>Attendance Rate</span>
            <strong>{attendanceRate}%</strong>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table" aria-label="Daily attendance">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Class</th>
                <th>Status</th>
                <th>Mark Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const record = recordByStudentId.get(student.id);
                const displayedStatus = record ? record.status : "Not Marked";

                return (
                  <tr key={student.id}>
                    <td className="cell-strong">{student.name}</td>
                    <td>{student.rollNumber}</td>
                    <td>
                      {student.studentClass} ({student.section})
                    </td>
                    <td>
                      {displayedStatus === "Not Marked" ? (
                        <span className="badge badge-neutral">Not Marked</span>
                      ) : (
                        <span
                          className={`badge ${
                            displayedStatus === "Present" ? "badge-present" : "badge-absent"
                          }`}
                        >
                          {displayedStatus}
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn-small btn-present"
                          onClick={() => onMarkAttendance(student.id, selectedDate, "Present")}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          className="btn-small btn-absent"
                          onClick={() => onMarkAttendance(student.id, selectedDate, "Absent")}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
