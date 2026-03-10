import React, { useState } from "react";
import axios from "axios";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    const token = localStorage.getItem("token"); // get stored token

    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTasks(res.data.tasks);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch tasks");
    }
  };

  return (
    <div>
      <h2>User Tasks</h2>
      <button onClick={fetchTasks}>Load My Tasks</button>
      {error && <p>{error}</p>}
      <ul>
       {tasks?.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
    </div>
  );
}

export default TaskList;