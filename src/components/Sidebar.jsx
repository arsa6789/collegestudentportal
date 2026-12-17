const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "students", label: "Students" },
  { id: "attendance", label: "Attendance" },
  { id: "results", label: "Results" },
];

export default function Sidebar({ activePage, onNavigate, sidebarOpen, onToggle }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`} aria-label="Primary navigation">
      <button
        type="button"
        className="nav-close"
        onClick={() => onToggle(false)}
        aria-label="Close navigation"
      >
        ×
      </button>

      <div className="sidebar-brand">
        <div className="brand-badge">BCHC</div>
        <div>
          <div className="brand-title">Student Portal</div>
          <div className="brand-subtitle">Bahria College Hanif Campus</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => {
              onNavigate(item.id);
              onToggle(false);
            }}
          >
            <span className="nav-dot" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="event-tag">BahriaComp 1.0</div>
        <div className="campus-label">Bahria College Hanif Campus</div>
        <div className="sidebar-profile">
          <div className="avatar-sm">CA</div>
          <div>
            <div className="profile-name">College Administrator</div>
            <div className="profile-role">Admin Office</div>
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => onToggle(false)} aria-hidden="true" />
      )}
    </aside>
  );
}
