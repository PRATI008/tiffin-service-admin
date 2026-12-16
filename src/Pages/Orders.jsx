import React, { useEffect, useState } from "react";
import { adminAPI } from "../services/api";

const STATUSES = ["Confirmed", "Accepted", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getOrders();
      setOrders(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatus = async (orderId, status) => {
    await adminAPI.updateOrderStatus(orderId, status);
    load();
  };

  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 style={{ margin: 0 }}>Platform Orders ({filtered.length})</h2>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>Monitor and manage all customer orders</p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #cbd5e1" }}>
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: "#64748b" }}>No orders found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((o) => (
            <div key={o._id || o.orderId} style={{ background: "#fff", padding: 16, borderRadius: 12, border: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <strong>#{o.orderId}</strong> • ₹{o.totalAmount} • <span style={{ color: "#ea580c", fontWeight: 600 }}>{o.status}</span>
                <div style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>{o.itemsSummary || "Tiffin Order"}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{o.customerName || "Customer"} ({o.customerPhone || "N/A"}) • {o.deliveryAddress}</div>
              </div>
              <select value={o.status} onChange={(e) => handleStatus(o.orderId, e.target.value)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #cbd5e1" }}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

