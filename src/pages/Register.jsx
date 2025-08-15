import React, { useState } from "react";
import { registerUser } from "../api/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser({ name, email, password });
      alert("User registered successfully!");
      setName(""); setEmail(""); setPassword("");
    }  catch (error) {
  console.error("Registration error:", error); // For dev console
  if (error.response && error.response.data) {
    alert("Error: " + JSON.stringify(error.response.data));
  } else {
    alert("Error: " + error.message);
  }
}

  };

  return (
     <div className="center-container">
        <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
      </div>
    </div>
  );
}

export default Register;
