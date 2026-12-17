import { DEFAULT_DATE, recentActivityItems } from "../data/sampleData";
import { calculateAttendancePercentage, getAttendanceForDate } from "../utils/attendanceUtils";

export default function DashboardPage({ students, attendance }) {
  const todayRecords = getAttendanceForDate(attendance, DEFAULT_DATE);
  const presentToday = todayRecords.filter((r) => r.status === "Present").length;
  const absentToday = todayRecords.filter((r) => r.status === "Absent").length;

  const totalAttended = students.reduce((sum, s) => sum + s.attendedDays, 0);
  const totalPossible = students.reduce((sum, s) => sum + s.totalDays, 0);
  const averageAttendance = calculateAttendancePercentage(totalAttended, totalPossible);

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
          <span className="stat-meta">Marked for {DEFAULT_DATE}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Absent Today</span>
          <strong className="stat-value text-red">{absentToday}</strong>
          <span className="stat-meta">Marked for {DEFAULT_DATE}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Average Attendance</span>
          <strong className="stat-value">{averageAttendance}%</strong>
          <span className="stat-meta">Across current term</span>
        </div>
      </section>

      <div className="dashboard-columns">
        <section className="panel">
          <div className="panel-header">
            <h2>Recent Student Registrations</h2>
            <span className="panel-sub">Latest enrollments</span>
          </div>

          <div className="table-wrap">
            <table className="data-table">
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
              <span className="panel-sub">{DEFAULT_DATE}</span>
            </div>

            <div className="overview-bars">
              <div className="overview-row">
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

              <div className="overview-row">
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
