import React from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div>
      <RegisterForm />
      <hr />
      <LoginForm />
      <hr />
      <TaskList />
    </div>
  );
}

export default App;