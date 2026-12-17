const PAGE_TITLES = {
  dashboard: "Dashboard",
  students: "Students",
  attendance: "Attendance",
  results: "Results",
};

export default function TopBar({ activePage, sidebarOpen, onToggleMenu }) {
  const formattedDate = new Date().toLocaleDateString("en-PK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div>
        <button
          type="button"
          className="menu-toggle"
          onClick={() => onToggleMenu(!sidebarOpen)}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={sidebarOpen}
        >
          ☰
        </button>
        <h1 className="page-title">{PAGE_TITLES[activePage] || "Dashboard"}</h1>
        <p className="welcome-text">Welcome back, College Administrator</p>
      </div>

      <div className="topbar-right">
        <div className="date-pill">{formattedDate}</div>
        <div className="event-pill">BahriaComp 1.0</div>
        <div className="topbar-avatar" title="College Administrator">
          CA
        </div>
      </div>
    </header>
  );
}
