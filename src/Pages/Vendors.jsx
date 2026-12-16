import React, { useEffect, useState } from "react";
import { adminAPI } from "../services/api";
import "./AdminPages.css";

const emptyForm = { name: "", kitchenName: "", phone: "", email: "", address: "", city: "Indore" };

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getSuppliers();
      setVendors(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (v) => {
    setEditingId(v._id);
    setForm({
      name: v.name || "",
      kitchenName: v.kitchenName || "",
      phone: v.phone || "",
      email: v.email || "",
      address: v.address || "",
      city: v.city || "Indore",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await adminAPI.updateSupplier(editingId, form);
    } else {
      await adminAPI.addSupplier(form);
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this tiffin supplier?")) return;
    await adminAPI.deleteSupplier(id);
    load();
  };

  const toggleStatus = async (v, field) => {
    await adminAPI.updateSupplierStatus(v._id, { [field]: !v[field] });
    load();
  };

  return (
    <div className="adm-page">
      <div className="adm-header">
        <div>
          <h1 className="adm-title">Tiffin Suppliers ({vendors.length})</h1>
          <p className="adm-subtitle">Add, edit, verify, suspend or remove tiffin suppliers.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          style={{ background: "#ea580c", color: "#fff", border: "none", padding: "10px 18px", borderRadius: 10, fontWeight: 600, cursor: "pointer" }}
        >
          + Add Tiffin Supplier
        </button>
      </div>

      <div className="adm-card">
        {loading ? (
          <div style={{ padding: 24, color: "#64748b" }}>Loading suppliers...</div>
        ) : vendors.length === 0 ? (
          <div style={{ padding: 24, color: "#64748b" }}>No tiffin suppliers found.</div>
        ) : (
          vendors.map((v) => (
            <div key={v._id} className="adm-row">
              <div>
                <strong style={{ color: "#0f172a" }}>{v.kitchenName}</strong> • {v.name}
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>
                  {v.phone} • {v.address}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <span className={`adm-badge ${v.isVerified ? "adm-badge--green" : "adm-badge--orange"}`}>
                    {v.isVerified ? "Verified" : "Pending"}
                  </span>
                  <span className={`adm-badge ${v.isActive ? "adm-badge--slate" : "adm-badge--orange"}`}>
                    {v.isActive ? "Active" : "Suspended"}
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button type="button" onClick={() => openEdit(v)} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}>Edit</button>
                <button type="button" onClick={() => toggleStatus(v, "isVerified")} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}>
                  {v.isVerified ? "Unverify" : "Verify"}
                </button>
                <button type="button" onClick={() => toggleStatus(v, "isActive")} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}>
                  {v.isActive ? "Suspend" : "Activate"}
                </button>
                <button type="button" onClick={() => handleDelete(v._id)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: "#fee2e2", color: "#b91c1c", cursor: "pointer" }}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 460, borderRadius: 14, padding: 24, boxShadow: "0 20px 45px rgba(0,0,0,0.2)" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: "1.1rem" }}>
              {editingId ? "Edit Tiffin Supplier" : "Add Tiffin Supplier"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input placeholder="Owner Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
              <input placeholder="Kitchen Name *" value={form.kitchenName} onChange={(e) => setForm({ ...form, kitchenName: e.target.value })} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
              <input placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
              <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
              <input placeholder="Address *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1" }} />
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <button type="submit" style={{ flex: 1, background: "#ea580c", color: "#fff", border: "none", padding: 11, borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
                  {editingId ? "Save Changes" : "Add Supplier"}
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

export default Vendors;
