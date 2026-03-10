import React from "react";

function Sidebar() {
  return (

    <div style={{
      width: "220px",
      height: "100vh",
      background: "#f5f5f7",
      padding: "20px",
      boxShadow: "2px 0 8px rgba(0,0,0,0.05)"
    }}>

      <h2>Tasks</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>

        <li>Inbox</li>
        <li>Today</li>
        <li>Upcoming</li>
        <li>Completed</li>
        <li>Projects</li>

      </ul>

    </div>
  );
}

export default Sidebar;