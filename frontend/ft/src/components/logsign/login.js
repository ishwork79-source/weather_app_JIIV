import React, { useState } from "react";
import "./auth.css";

function Login({ onLoginSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        alert("Invalid server response");
        return;
      }

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // ✅ FIXED: Save user data correctly
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.user.email);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Show success message
      alert("Login successful!");
      
      // ✅ Open dashboard
      onLoginSuccess();
    } catch (err) {
      alert("Server unreachable. Is backend running?");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
        <button type="button" className="close-btn" onClick={onClose}>
          Close
        </button>
      </form>
    </div>
  );
}

export default Login;