import React from "react";
import LoginForm from "../components/LoginForm";

function LoginPage({ setIsLoggedIn }) {
  return (
    <div>
      <h1>Login</h1>
      <LoginForm setIsLoggedIn={setIsLoggedIn} />
    </div>
  );
}

export default LoginPage;