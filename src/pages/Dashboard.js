import React, { useState } from "react";
import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

export default function Dashboard() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");

  const saveStudents = (newStudents) => {
    setStudents(newStudents);
    localStorage.setItem("students", JSON.stringify(newStudents));
  };

  const addStudent = (student) => {
    const newStudents = [...students, { id: Date.now(), ...student }];
    saveStudents(newStudents);
  };

  const updateStudent = (updated) => {
    const newStudents = students.map((s) => (s.id === updated.id ? updated : s));
    saveStudents(newStudents);
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    const newStudents = students.filter((s) => s.id !== id);
    saveStudents(newStudents);
  };

  const filteredStudents = students.filter((s) =>
    s.fullname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h3 className="mb-4 text-primary">Student Information System</h3>

        <div className="row mb-3">
          <div className="col-md-6">
            <StudentForm
              addStudent={addStudent}
              editingStudent={editingStudent}
              updateStudent={updateStudent}
            />
          </div>
          <div className="col-md-6">
            <input
              className="form-control mb-3"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <StudentTable
              students={filteredStudents}
              deleteStudent={deleteStudent}
              setEditingStudent={setEditingStudent}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
