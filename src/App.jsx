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
    const parsed = raw ? JSON.parse(raw) : null;
    // Validate shape: must be an array. Fall back to defaults if corrupted.
    if (Array.isArray(parsed)) return parsed;
    return fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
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
    // Remove orphaned attendance records for the deleted student.
    setAttendance((prev) => prev.filter((r) => r.studentId !== studentId));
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
          defaultStatus: status,
        },
      ];
    });
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        sidebarOpen={sidebarOpen}
        onToggle={setSidebarOpen}
      />

      <div className="app-main">
        <TopBar
          activePage={activePage}
          sidebarOpen={sidebarOpen}
          onToggleMenu={setSidebarOpen}
        />

        <main className="app-content">
          {activePage === "dashboard" && (
            <DashboardPage students={students} attendance={attendance} />
          )}

          {activePage === "students" && (
            <StudentsPage
              students={students}
              attendance={attendance}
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

          {activePage === "results" && (
            <ResultsPage results={results} students={students} />
          )}
        </main>
      </div>
    </div>
  );
}
