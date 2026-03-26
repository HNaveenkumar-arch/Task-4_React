import React from 'react'
import "./App.css";

export default function StudentCard({student}) {
  return (
    <div className="card">
      <p><strong>Name : </strong>{student.name}</p>
      <p><strong>Course :</strong> {student.course}</p>

      <p>
        <strong>Status :</strong>{" "}
        {student.isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

