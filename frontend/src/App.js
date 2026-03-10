import React, { useState, useEffect } from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import TaskList from "./components/TaskList";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div>

      <h1>Task Manager</h1>

      {!isLoggedIn && (
        <>
          <RegisterForm />
          <hr />
          <LoginForm setIsLoggedIn={setIsLoggedIn} />
        </>
      )}

      {isLoggedIn && (
        <>
          <button onClick={logout}>Logout</button>
          <TaskList />
        </>
      )}

    </div>
  );
}

export default App;