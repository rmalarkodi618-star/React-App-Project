import React, { useState } from "react";
import "./AttendanceTable.css";

const AttendanceTable = () => {
  const [attendance, setAttendance] = useState([
    { name: "Student A", status: "Present" },
    { name: "Student B", status: "Absent" },
    { name: "Student C", status: "Present" },
  ]);

  const toggleStatus = (index) => {
    const updated = [...attendance];
    updated[index].status =
      updated[index].status === "Present" ? "Absent" : "Present";
    setAttendance(updated);
  };

  return (
    <div className="attendance-table">
      <h2>1‑Click Attendance</h2>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.status}</td>
              <td>
                <button onClick={() => toggleStatus(index)}>Toggle</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
