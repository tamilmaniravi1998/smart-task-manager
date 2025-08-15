import React, { useState } from "react";
import { getUserByEmail } from "../api/api";

function Login() {
  const [email, setEmail] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await getUserByEmail(email);
      alert("Welcome " + res.data.name);
    } catch (error) {
      alert("User not found!");
    }
  };

  return (
     <div className="center-container">
        <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      </div>
    </div>
  );
}

export default Login;
