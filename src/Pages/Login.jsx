import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Invalid credentials");
      }
      localStorage.setItem("shripra_admin", JSON.stringify(data.data));
      localStorage.setItem("shripra_admin_token", data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: 380, background: "#fff", padding: 28, borderRadius: 14, border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(15,23,42,0.06)" }}>
        <h2 style={{ margin: "0 0 6px", fontSize: "1.35rem", color: "#0f172a" }}>SHRIPRA Super Admin</h2>
        <p style={{ margin: "0 0 20px", fontSize: 13, color: "#64748b" }}>Sign in to manage the platform</p>

        {error && (
          <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "8px 12px", borderRadius: 8, fontSize: 13, marginBottom: 14 }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Email</label>
          <input type="email" placeholder="Enter admin email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Password</label>
          <input type="password" placeholder="Enter password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", background: "#ea580c", color: "#fff", border: "none", padding: 11, borderRadius: 8, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
};

export default Login;
