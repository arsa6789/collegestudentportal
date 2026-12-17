import { useState } from "react";
import { validateNewStudent } from "../utils/studentUtils";

export default function AddStudentModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [studentClass, setStudentClass] = useState("HSSC-I");
  const [section, setSection] = useState("A");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const formData = { name, rollNumber, studentClass, section };
    const validationError = validateNewStudent(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    onSave(formData);
    setName("");
    setRollNumber("");
    setStudentClass("HSSC-I");
    setSection("A");
    setError("");
    onClose();
  }

  function handleCancel() {
    setError("");
    onClose();
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="add-student-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="add-student-title">Add New Student</h2>
          <button type="button" className="icon-close" onClick={handleCancel} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-field">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              placeholder="e.g. Omar Farooq"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="student-roll">Roll Number</label>
            <input
              id="student-roll"
              type="text"
              placeholder="e.g. BCHC-1106"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="student-class">Class</label>
              <select
                id="student-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
              >
                <option value="HSSC-I">HSSC-I</option>
                <option value="HSSC-II">HSSC-II</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="student-section">Section</label>
              <select
                id="student-section"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
