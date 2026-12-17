import { formatObtainedMarks, calculateGrade } from "../utils/resultsUtils";

export default function ResultsPage({ results, students }) {
  // Hide results for students that no longer exist (matched by roll number).
  const validRollNumbers = new Set(students.map((s) => s.rollNumber));
  const visibleResults = results.filter((row) => validRollNumbers.has(row.rollNumber));

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="page-intro">
          <div>
            <h2>Academic Results</h2>
            <p className="section-desc">
              Mid-term assessment scores and grades for HSSC-I and HSSC-II students.
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table" aria-label="Academic results">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Subject</th>
                <th>Obtained Marks</th>
                <th>Total Marks</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {visibleResults.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    No result records to display.
                  </td>
                </tr>
              ) : (
                visibleResults.map((row) => {
                  // Derive the grade from marks instead of trusting the stored string.
                  const grade = calculateGrade(row.obtainedMarks, row.totalMarks);
                  return (
                    <tr key={row.id}>
                      <td className="cell-strong">{row.studentName}</td>
                      <td>{row.rollNumber}</td>
                      <td>{row.subject}</td>
                      <td>{formatObtainedMarks(row.obtainedMarks)}</td>
                      <td>{row.totalMarks}</td>
                      <td>
                        <span
                          className={`badge ${
                            grade === "F" || grade === "N/A" ? "badge-absent" : "badge-present"
                          }`}
                        >
                          {grade}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
