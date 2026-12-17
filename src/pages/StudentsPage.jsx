import { useState } from "react";
import AddStudentModal from "../components/AddStudentModal";
import { getStudentAttendanceStats } from "../utils/attendanceUtils";
import { createStudentRecord, searchStudents, sortStudentsByName } from "../utils/studentUtils";

export default function StudentsPage({ students, attendance, onAddStudent, onDeleteStudent }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortByName, setSortByName] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Displayed list is derived from students + search query + sort (not stored as separate state),
  // so add/delete during an active search no longer wipes the search results.
  const search = searchStudents(students, searchQuery);
  let displayedStudents = [...search.results];
  const searchMessage = search.message;
  if (sortByName) {
    displayedStudents = sortStudentsByName(displayedStudents);
  }

  function handleSortByName() {
    // Sort the currently displayed (searched) list, not the full list.
    // Toggles sort on/off so the user can return to search order.
    setSortByName((prev) => !prev);
  }

  function handleResetStudents() {
    setSearchQuery("");
    setSortByName(false);
  }

  function openAddStudentForm() {
    setIsAddModalOpen(true);
  }

  function handleSaveStudent(formData) {
    const newRecord = createStudentRecord(formData);
    onAddStudent(newRecord);
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="page-intro">
          <div>
            <h2>Students</h2>
            <p className="section-desc">
              Manage enrolled HSSC-I and HSSC-II student records for Bahria College Hanif Campus.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={openAddStudentForm}
          >
            + Add Student
          </button>
        </div>

        <div className="toolbar">
          <div className="search-group">
            <form onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                className="search-field"
                placeholder="Search by student name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          <div className="toolbar-actions">
            <button type="button" className="btn btn-navy" onClick={handleSortByName}>
              Sort by Name
            </button>
            <button type="button" className="btn btn-outline" onClick={handleResetStudents}>
              Reset
            </button>
          </div>
        </div>

        {searchMessage && <div className="info-banner">{searchMessage}</div>}

        <div className="table-wrap">
          <table className="data-table" aria-label="Student directory">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Class</th>
                <th>Section</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayedStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    No student records to display.
                  </td>
                </tr>
              ) : (
                displayedStudents.map((student) => {
                  const stats = getStudentAttendanceStats(attendance, student.id);
                  const pct = stats.percentage === null ? "N/A" : `${stats.percentage}%`;
                  return (
                    <tr key={student.id}>
                      <td className="cell-strong">{student.name}</td>
                      <td>{student.rollNumber}</td>
                      <td>{student.studentClass}</td>
                      <td>{student.section}</td>
                      <td>{pct}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn-link"
                            onClick={() => setSelectedStudent(student)}
                          >
                            View
                          </button>
                          <button
                            type="button"
                            className="btn-link danger"
                            onClick={() => {
                              if (window.confirm(`Delete ${student.name}?`)) onDeleteStudent(student.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedStudent && (
        <div className="modal-backdrop" onClick={() => setSelectedStudent(null)}>
          <div className="modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Student Details</h2>
              <button
                type="button"
                className="icon-close"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <dl className="detail-list">
              <div>
                <dt>Name</dt>
                <dd>{selectedStudent.name}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{selectedStudent.rollNumber}</dd>
              </div>
              <div>
                <dt>Class &amp; Section</dt>
                <dd>
                  {selectedStudent.studentClass} — Section {selectedStudent.section}
                </dd>
              </div>
              <div>
                <dt>Attendance Days</dt>
                <dd>
                  {selectedStudent.attendedDays} / {selectedStudent.totalDays} days
                </dd>
              </div>
              <div>
                <dt>Registered</dt>
                <dd>{selectedStudent.registeredAt}</dd>
              </div>
            </dl>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveStudent}
        students={students}
      />
    </div>
  );
}
