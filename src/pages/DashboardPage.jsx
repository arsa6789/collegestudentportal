import { recentActivityItems } from "../data/sampleData";
import {
  calculateAttendancePercentage,
  getAttendanceForDate,
  getStudentAttendanceStats,
} from "../utils/attendanceUtils";

export default function DashboardPage({ students, attendance }) {
  // Use the real current date (local time) instead of a hardcoded past date.
  const today = new Date().toISOString().slice(0, 10);

  const todayRecords = getAttendanceForDate(attendance, today);
  const presentToday = todayRecords.filter((r) => r.status === "Present").length;
  const absentToday = todayRecords.filter((r) => r.status === "Absent").length;

  // Average attendance derived from attendance records (Present / total records per student),
  // not the static attendedDays/totalDays seed values.
  const studentStats = students.map((s) => getStudentAttendanceStats(attendance, s.id));
  const totalAttended = studentStats.reduce((sum, { present }) => sum + present, 0);
  const totalRecords = studentStats.reduce((sum, { total }) => sum + total, 0);
  const averageAttendance = calculateAttendancePercentage(totalAttended, totalRecords);

  const recentRegistrations = [...students].slice(-5).reverse();

  return (
    <div className="page-stack">
      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <strong className="stat-value">{students.length}</strong>
          <span className="stat-meta">Enrolled in HSSC-I &amp; HSSC-II</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Present Today</span>
          <strong className="stat-value text-green">{presentToday}</strong>
          <span className="stat-meta">Marked for {today}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Absent Today</span>
          <strong className="stat-value text-red">{absentToday}</strong>
          <span className="stat-meta">Marked for {today}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Average Attendance</span>
          <strong className="stat-value">{averageAttendance}%</strong>
          <span className="stat-meta">Derived from attendance records</span>
        </div>
      </section>

      <div className="dashboard-columns">
        <section className="panel">
          <div className="panel-header">
            <h2>Recent Student Registrations</h2>
            <span className="panel-sub">Latest enrollments</span>
          </div>

          <div className="table-wrap">
            <table className="data-table" aria-label="Recent student registrations">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Class</th>
                  <th>Registered</th>
                </tr>
              </thead>
              <tbody>
                {recentRegistrations.map((student) => (
                  <tr key={student.id}>
                    <td className="cell-strong">{student.name}</td>
                    <td>{student.rollNumber}</td>
                    <td>
                      {student.studentClass} ({student.section})
                    </td>
                    <td className="cell-muted">{student.registeredAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="side-stack">
          <section className="panel">
            <div className="panel-header">
              <h2>Attendance Overview</h2>
              <span className="panel-sub">{today}</span>
            </div>

            <div className="overview-bars">
              <div>
                <div className="overview-labels">
                  <span>Present</span>
                  <strong>{presentToday} students</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill bar-green"
                    style={{
                      width: `${todayRecords.length ? (presentToday / todayRecords.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="overview-labels">
                  <span>Absent</span>
                  <strong>{absentToday} students</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill bar-red"
                    style={{
                      width: `${todayRecords.length ? (absentToday / todayRecords.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2>Recent Activity</h2>
            </div>

            <ul className="activity-list">
              {recentActivityItems.map((item) => (
                <li key={item.id} className="activity-item">
                  <div>
                    <div className="activity-title">{item.title}</div>
                    <div className="activity-time">{item.timestamp}</div>
                  </div>
                  <span className="tag-neutral">{item.category}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
