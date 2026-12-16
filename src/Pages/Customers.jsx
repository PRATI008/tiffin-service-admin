import React, { useEffect, useState } from "react";
import { adminAPI } from "../services/api";

const Customers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getUsers();
      setUsers(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleRole = async (id, role) => {
    await adminAPI.updateUserRole(id, role);
    load();
  };

  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    return !q || (u.name || "").toLowerCase().includes(q) || (u.phone || "").toLowerCase().includes(q);
  });

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 style={{ margin: 0 }}>Customers & Users ({filtered.length})</h2>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>Manage registered users and roles</p>
        </div>
        <input placeholder="Search name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #cbd5e1", minWidth: 220 }} />
      </div>

      {loading ? (
        <p>Loading customers...</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: "#64748b" }}>No users found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((u) => (
            <div key={u._id} style={{ background: "#fff", padding: 16, borderRadius: 12, border: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <strong>{u.name}</strong> • <span style={{ fontSize: 12, background: "#f1f5f9", padding: "2px 8px", borderRadius: 999 }}>{u.role || "customer"}</span>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{u.phone} • {u.email || "No email"} • Wallet: ₹{u.walletBalance ?? 0}</div>
              </div>
              <select value={u.role || "customer"} onChange={(e) => handleRole(u._id, e.target.value)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #cbd5e1" }}>
                <option value="customer">Customer</option>
                <option value="supplier">Supplier</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Customers;

