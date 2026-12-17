import { formatObtainedMarks } from "../utils/resultsUtils";

export default function ResultsPage({ results }) {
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
          <table className="data-table">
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
              {results.map((row) => (
                <tr key={row.id}>
                  <td className="cell-strong">{row.studentName}</td>
                  <td>{row.rollNumber}</td>
                  <td>{row.subject}</td>
                  <td>{formatObtainedMarks(row.obtainedMarks)}</td>
                  <td>{row.totalMarks}</td>
                  <td>
                    <span
                      className={`badge ${
                        row.grade === "F" ? "badge-absent" : "badge-present"
                      }`}
                    >
                      {row.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
