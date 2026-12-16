import React, { useEffect, useState } from "react";
import { adminAPI } from "../services/api";
import "./AdminPages.css";

const Subscriptions = () => {
  const [subs, setSubs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    userId: "",
    title: "",
    price: "",
    validity: "Month",
    description: "",
  });

  const load = async () => {
    try {
      setLoading(true);
      const [subRes, usrRes] = await Promise.all([
        adminAPI.getSubscriptions(),
        adminAPI.getUsers(),
      ]);
      setSubs(subRes.data || []);
      const usrList = usrRes.data || [];
      setUsers(usrList);
      if (usrList.length > 0 && !form.userId) {
        setForm((f) => ({ ...f, userId: usrList[0]._id }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await adminAPI.addSubscription(form);
    setModalOpen(false);
    load();
  };

  const toggleSub = async (u) => {
    const next = u.activeSubscription?.status === "Active" ? "Paused" : "Active";
    await adminAPI.updateSubscriptionStatus(u._id, next);
    load();
  };

  return (
    <div className="adm-page">
      <div className="adm-header">
        <div>
          <h1 className="adm-title">Customer Subscriptions ({subs.length})</h1>
          <p className="adm-subtitle">Manage active and paused tiffin subscription plans.</p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          style={{ background: "#ea580c", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 10, fontWeight: 600, cursor: "pointer" }}
        >
          + Add Subscription
        </button>
      </div>

      <div className="adm-card">
        {loading ? (
          <div style={{ padding: 24, color: "#64748b" }}>Loading subscriptions...</div>
        ) : subs.length === 0 ? (
          <div style={{ padding: 32, textAlign: "center", color: "#64748b" }}>
            No customer subscriptions yet. Click "+ Add Subscription" to assign a plan.
          </div>
        ) : (
          subs.map((u) => (
            <div key={u._id} className="adm-row">
              <div>
                <strong>{u.name}</strong> ({u.phone})
                <div style={{ fontSize: 13, color: "#475569", marginTop: 3 }}>
                  {u.activeSubscription?.planName} • ₹{u.activeSubscription?.price ?? 0} / {u.activeSubscription?.validity || "Month"}
                </div>
                {u.activeSubscription?.description && (
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                    {u.activeSubscription.description}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggleSub(u)}
                className={`adm-badge ${u.activeSubscription?.status === "Active" ? "adm-badge--green" : "adm-badge--orange"}`}
                style={{ border: "none", cursor: "pointer", padding: "6px 14px" }}
              >
                {u.activeSubscription?.status || "Active"} (Toggle)
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Subscription Modal */}
      {modalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 440, borderRadius: 14, padding: 24, boxShadow: "0 20px 45px rgba(0,0,0,0.2)" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem" }}>Add Subscription</h3>
            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <select value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
                <option value="">Select Customer *</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name} ({u.phone})
                  </option>
                ))}
              </select>

              <input
                placeholder="Title *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
              />

              <input
                type="number"
                min="1"
                placeholder="Price (₹) *"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}
              />

              <select value={form.validity} onChange={(e) => setForm({ ...form, validity: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }}>
                <option value="Day">Day</option>
                <option value="Week">Week</option>
                <option value="Month">Month</option>
                <option value="Year">Year</option>
              </select>

              <textarea
                rows={3}
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", fontFamily: "inherit" }}
              />

              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <button type="submit" style={{ flex: 1, background: "#ea580c", color: "#fff", border: "none", padding: 11, borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
                  Save Subscription
                </button>
                <button type="button" onClick={() => setModalOpen(false)} style={{ padding: "11px 16px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
