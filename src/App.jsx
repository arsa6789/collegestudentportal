import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import DashboardPage from "./pages/DashboardPage";
import StudentsPage from "./pages/StudentsPage";
import AttendancePage from "./pages/AttendancePage";
import ResultsPage from "./pages/ResultsPage";
import { initialAttendance, initialResults, initialStudents } from "./data/sampleData";
import { isSameDate } from "./utils/attendanceUtils";

const STORAGE_KEYS = {
  students: "bchc_portal_students_v2",
  attendance: "bchc_portal_attendance_v2",
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [students, setStudents] = useState(() =>
    loadFromStorage(STORAGE_KEYS.students, initialStudents)
  );
  const [attendance, setAttendance] = useState(() =>
    loadFromStorage(STORAGE_KEYS.attendance, initialAttendance)
  );
  const [results] = useState(initialResults);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
    } catch {
      // ignore storage quota errors
    }
  }, [students]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.attendance, JSON.stringify(attendance));
    } catch {
      // ignore storage quota errors
    }
  }, [attendance]);

  function handleAddStudent(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDeleteStudent(studentId) {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  }

  function handleMarkAttendance(studentId, date, status) {
    setAttendance((prev) => {
      const idx = prev.findIndex(
        (r) => r.studentId === studentId && isSameDate(r.date, date)
      );
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], status };
        return updated;
      }
      return [
        ...prev,
        {
          id: `att-${Date.now()}-${studentId}`,
          studentId,
          date,
          status,
          defaultStatus: "Present",
        },
      ];
    });
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="app-main">
        <TopBar activePage={activePage} />

        <main className="app-content">
          {activePage === "dashboard" && (
            <DashboardPage students={students} attendance={attendance} />
          )}

          {activePage === "students" && (
            <StudentsPage
              students={students}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          {activePage === "attendance" && (
            <AttendancePage
              students={students}
              attendance={attendance}
              onMarkAttendance={handleMarkAttendance}
            />
          )}

          {activePage === "results" && <ResultsPage results={results} />}
        </main>
      </div>
    </div>
  );
}
