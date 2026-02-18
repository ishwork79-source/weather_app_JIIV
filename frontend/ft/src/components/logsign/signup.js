import React, { useState } from "react";
import "./auth.css";

function Signup({ onSignupSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ validation rules
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*\d).{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Email validation
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Password strength validation
    if (!passwordRegex.test(password)) {
      alert("Password must be at least 8 characters and include a number");
      return;
    }

    // Confirm password check
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // 🔴 FIXED: Added confirmPassword!
        body: JSON.stringify({ email, password, confirmPassword }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        alert("Invalid server response");
        return;
      }

      if (!res.ok) {
        alert(data.message || "Signup failed");
        return;
      }

      // ✅ Save user data
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.user.email);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      // ✅ Show success message
      alert("Signup successful! You are now logged in.");
      
      // ✅ Close modal and set logged in state
      onSignupSuccess();
    } catch (err) {
      alert("Server error. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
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

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Signup</button>
        <button type="button" className="close-btn" onClick={onClose}>
          Close
        </button>
      </form>
    </div>
  );
}

export default Signup;