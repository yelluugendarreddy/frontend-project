import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL : "http://localhost:9091";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      alert("Signup Successful 🎉");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="container section auth-section">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Sign up to access your personalized shopping dashboard.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email Address
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              placeholder="Create a secure password"
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="auth-submit">Sign Up</button>
        </form>

        <button type="button" className="auth-switch" onClick={() => navigate('/login')}>
          Already have an account? <span>Login</span>
        </button>
      </div>
    </section>
  );
}

export default Signup;
