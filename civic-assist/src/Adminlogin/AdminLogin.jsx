import React, { useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true; // important for session cookies

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/admins/login", { email, password });
      window.location.href = "/admin/profile";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container mt-5 text-light">
      <h3>Admin Login</h3>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          className="form-control my-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="btn btn-primary mt-2">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
