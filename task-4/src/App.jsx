import React from 'react'
import StudentCard from "./StudentCard";


export default function App() {
  
  const students = [
    { id: 1, name: "Naveen", course: "React", isActive: true },
    { id: 2, name: "Kumar", course: "HTML", isActive: false },
    { id: 3, name: "Sasi", course: "CSS", isActive: true },
    { id: 4, name: "Dinesh", course: "Python", isActive: false },
    { id: 4, name: "kathir", course: "Java", isActive: true },
    { id: 4, name: "Rajesh", course: "Database", isActive: true }
  ];
  return (
       <div className="app">
      <h1 className='head1'>Student List</h1>
      <div className='card1'>
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
      </div>
    </div>
  );
}

