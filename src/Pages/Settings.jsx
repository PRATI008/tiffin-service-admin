import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPages.css";

const Settings = () => {
  const navigate = useNavigate();
  const savedAdmin = JSON.parse(localStorage.getItem("shripra_admin") || "{}");

  const [form, setForm] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("shripra_platform_settings") || "{}");
    return {
      platformName: saved.platformName || "SHRIPRA Tiffin Service",
      supportEmail: saved.supportEmail || "support@shripra.com",
      supportPhone: saved.supportPhone || "+91 98260 00000",
      defaultCommission: saved.defaultCommission ?? 15,
      maintenanceMode: saved.maintenanceMode ?? false,
    };
  });
  const [savedMsg, setSavedMsg] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("shripra_platform_settings", JSON.stringify(form));
    setSavedMsg("Settings saved successfully!");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleLogout = () => {
    localStorage.removeItem("shripra_admin");
    localStorage.removeItem("shripra_admin_token");
    navigate("/login");
  };

  return (
    <div className="adm-page">
      <div className="adm-header">
        <div>
          <h1 className="adm-title">Platform Settings</h1>
          <p className="adm-subtitle">Configure SHRIPRA Super Admin & platform defaults.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="adm-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 14, color: "#475569" }}>
          Signed in as: <strong>{savedAdmin.name || "SHRIPRA Super Admin"}</strong> ({savedAdmin.email || "admin@shripra.com"})
        </div>

        {savedMsg && (
          <div style={{ background: "#f0fdf4", color: "#15803d", padding: "10px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            {savedMsg}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Platform Name</label>
            <input value={form.platformName} onChange={(e) => setForm({ ...form, platformName: e.target.value })} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Support Email</label>
            <input type="email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Support Phone</label>
            <input value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 5 }}>Default Commission (%)</label>
            <input type="number" min="0" max="50" value={form.defaultCommission} onChange={(e) => setForm({ ...form, defaultCommission: Number(e.target.value) })} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
          </div>
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          <input type="checkbox" checked={form.maintenanceMode} onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })} />
          Maintenance Mode
        </label>

        <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
          <button type="submit" style={{ background: "#ea580c", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
            Save Settings
          </button>
          <button type="button" onClick={handleLogout} style={{ background: "#fee2e2", color: "#b91c1c", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;

