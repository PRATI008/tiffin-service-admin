const BASE_URL = import.meta.env.VITE_API_URL || "https://tiffin-service-backend-muxb.onrender.com/api";

const request = async (path, options = {}) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const adminAPI = {
  getOverview: () => request("/admin/overview"),
  getOrders: () => request("/admin/orders"),
  updateOrderStatus: (orderId, status) =>
    request(`/admin/orders/${orderId}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  getUsers: () => request("/admin/users"),
  updateUserRole: (id, role) =>
    request(`/admin/users/${id}/role`, {
      method: "PUT",
      body: JSON.stringify({ role }),
    }),
  getSuppliers: () => request("/admin/suppliers"),
  addSupplier: (payload) =>
    request("/admin/suppliers", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateSupplier: (id, payload) =>
    request(`/admin/suppliers/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteSupplier: (id) =>
    request(`/admin/suppliers/${id}`, {
      method: "DELETE",
    }),
  updateSupplierStatus: (id, payload) =>
    request(`/admin/suppliers/${id}/status`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  getSubscriptions: () => request("/admin/subscriptions"),
  addSubscription: (payload) =>
    request("/admin/subscriptions", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateSubscriptionStatus: (userId, status) =>
    request(`/admin/subscriptions/${userId}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
};

