import React from "react";

export default function StudentTable({ students, deleteStudent, setEditingStudent }) {
  return (
    <table className="table table-striped table-bordered shadow-sm">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Course</th>
          <th>Year/Section</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.length > 0 ? (
          students.map((s, i) => (
            <tr key={s.id}>
              <td>{i + 1}</td>
              <td>{s.fullname}</td>
              <td>{s.course}</td>
              <td>{s.section}</td>
              <td className="text-center">
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditingStudent(s)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteStudent(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center">
              No records found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
