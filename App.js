import React from "react";
import AttendanceTable from "./components/AttendanceTable";
import BatchPerformance from "./components/BatchPerformance";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Trainer Session Attendance Dashboard</h1>
      <AttendanceTable />
      <BatchPerformance />
    </div>
  );
}

export default App;
