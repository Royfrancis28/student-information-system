import React, { useState, useEffect } from "react";

export default function StudentForm({ addStudent, editingStudent, updateStudent }) {
  const [student, setStudent] = useState({ fullname: "",course: "", section: "" });

  useEffect(() => {
    if (editingStudent) setStudent(editingStudent);
    else setStudent({ fullname: "",course: "", section: "" });
  }, [editingStudent]);

  const handleChange = (e) =>
    setStudent({ ...student, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) updateStudent(student);
    else addStudent(student);
    setStudent({ fullname: "",course: "", section: "" });
  };

  return (
    <form className="card p-3 mb-4 shadow" onSubmit={handleSubmit}>
      <h5>{editingStudent ? "Edit Student" : "Add Student"}</h5>
      <input
        className="form-control mb-2"
        name="fullname"
        placeholder="Full Name"
        value={student.fullname}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-3"
        name="section"
        placeholder="Section"
        value={student.section}
        onChange={handleChange}
        required
      />
      <button className="btn btn-primary">{editingStudent ? "Update" : "Add"}</button>
    </form>
  );
}
