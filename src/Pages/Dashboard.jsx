import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminAPI } from "../services/api";
import "./AdminPages.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [overview, setOverview] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    activeOrders: 0,
    totalSuppliers: 0,
    verifiedSuppliers: 0,
    totalUsers: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [ov, ord] = await Promise.all([
          adminAPI.getOverview(),
          adminAPI.getOrders(),
        ]);
        if (ov.data) setOverview(ov.data);
        if (ord.data) setRecentOrders(ord.data.slice(0, 6));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="adm-page">
      <div className="adm-header">
        <div>
          <h1 className="adm-title">Super Admin Overview</h1>
          <p className="adm-subtitle">Live platform metrics across customers, suppliers, and orders.</p>
        </div>
      </div>

      <div className="adm-stats">
        <div className="adm-stat-card">
          <div className="adm-stat-label">Platform Revenue</div>
          <div className="adm-stat-value">₹{overview.totalRevenue}</div>
          <div className="adm-stat-sub">Excluding cancelled orders</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-label">Total Orders</div>
          <div className="adm-stat-value">{overview.totalOrders}</div>
          <div className="adm-stat-sub">{overview.activeOrders} active right now</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-label">Tiffin Suppliers</div>
          <div className="adm-stat-value">{overview.totalSuppliers}</div>
          <div className="adm-stat-sub">{overview.verifiedSuppliers} verified partners</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-label">Registered Users</div>
          <div className="adm-stat-value">{overview.totalUsers}</div>
          <div className="adm-stat-sub">Customers & partners</div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2 className="adm-card-title">Recent Platform Orders</h2>
          <button
            type="button"
            onClick={() => navigate("/admin/orders")}
            style={{ background: "none", border: "1px solid #cbd5e1", borderRadius: 8, padding: "5px 12px", fontSize: 13, cursor: "pointer" }}
          >
            View All
          </button>
        </div>

        {loading ? (
          <div style={{ padding: 24, color: "#64748b" }}>Loading...</div>
        ) : recentOrders.length === 0 ? (
          <div style={{ padding: 24, color: "#64748b" }}>No orders placed yet.</div>
        ) : (
          recentOrders.map((o) => (
            <div key={o._id || o.orderId} className="adm-row">
              <div>
                <strong>#{o.orderId}</strong> • {o.customerName || "Customer"}
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                  {o.itemsSummary || "Tiffin Order"}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className={`adm-badge ${o.status === "Delivered" ? "adm-badge--green" : "adm-badge--orange"}`}>
                  {o.status}
                </span>
                <strong>₹{o.totalAmount}</strong>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
