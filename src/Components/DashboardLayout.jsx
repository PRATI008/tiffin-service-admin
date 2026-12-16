
import React, { useState } from "react";
import "../Components/CSS/DashboardLayout.css";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  FiGrid,
  FiShoppingBag,
  FiUsers,
  FiUserCheck,
  FiCoffee,
  FiLayers,
  FiCreditCard,
  FiBarChart2,
  FiBell,
  FiMail,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiSearch,
  FiChevronRight,
  FiShield
} from "react-icons/fi";

const DashboardLayout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const menuItems = [
    {
      title: "SUPER ADMIN",
      items: [
        {
          name: "Dashboard",
          path: "/admin",
          icon: <FiGrid />,
          end: true
        },
        {
          name: "Customers",
          path: "/admin/customers",
          icon: <FiUsers />
        },
        {
          name: "Tiffin Suppliers",
          path: "/admin/tiffin-suppliers",
          icon: <FiUserCheck />
        },
        {
          name: "Subscriptions",
          path: "/admin/subscriptions",
          icon: <FiLayers />
        },
        {
          name: "Settings",
          path: "/admin/settings",
          icon: <FiSettings />
        }
      ]
    }
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("admin");
      sessionStorage.removeItem("token");

      navigate("/login");
    }
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        {/* Brand */}
        <div className="admin-brand">

          <div className="admin-brand-logo">
            
            <img src="./logo.png" alt="" />
          </div>

          <div className="admin-brand-text">
            <h2>SHRIPRA</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            className="sidebar-close-btn"
            onClick={closeSidebar}
          >
            <FiX />
          </button>

        </div>

        {/* Admin Profile */}
        <div className="admin-sidebar-profile">

          <div className="admin-profile-avatar">
            A
          </div>

          <div className="admin-profile-info">
            <h4>Administrator</h4>
            <span>
              <span className="admin-online-dot"></span>
              Super Admin
            </span>
          </div>

        </div>

        {/* Navigation */}
        <div className="admin-sidebar-menu">

          {menuItems.map((section, index) => (

            <div className="admin-menu-section" key={index}>

              <p className="admin-menu-heading">
                {section.title}
              </p>

              {section.items.map((item) => (

                <NavLink
                  to={item.path}
                  end={item.end}
                  key={item.name}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    isActive
                      ? "admin-nav-link active"
                      : "admin-nav-link"
                  }
                >

                  <span className="admin-nav-icon">
                    {item.icon}
                  </span>

                  <span className="admin-nav-name">
                    {item.name}
                  </span>

                  <FiChevronRight className="admin-nav-arrow" />

                </NavLink>

              ))}

            </div>

          ))}

        </div>

        {/* Sidebar Bottom */}
        <div className="admin-sidebar-bottom">

          <NavLink
            to="/admin/settings"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span className="admin-nav-icon">
              <FiSettings />
            </span>

            <span className="admin-nav-name">
              Settings
            </span>
          </NavLink>

          <div className="admin-sidebar-divider"></div>

          <button
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <FiLogOut />
            <span>Logout</span>
          </button>

          <div className="admin-sidebar-footer">
            <FiShield />
            <span>SHRIPRA Admin v1.0</span>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Topbar */}
        <header className="admin-topbar">

          <div className="admin-topbar-left">

            <button
              className="admin-mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu />
            </button>

            <div className="admin-page-heading">
              <h2>Admin Dashboard</h2>
              <p>Welcome back! Manage your SHRIPRA platform.</p>
            </div>

          </div>

          <div className="admin-topbar-right">

            <div className="admin-search-box">
              <FiSearch />
              <input
                type="text"
                placeholder="Search anything..."
                aria-label="Search"
              />
            </div>

            <button
              className="admin-notification-btn"
              onClick={() => navigate("/admin/notifications")}
              aria-label="Notifications"
            >
              <FiBell />
              <span className="admin-notification-dot"></span>
            </button>

            <div className="admin-topbar-user">

              <div className="admin-topbar-avatar">
                A
              </div>

              <div className="admin-topbar-user-info">
                <h4>Admin</h4>
                <span>Super Admin</span>
              </div>

            </div>

          </div>

        </header>

        {/* Dynamic Page Content */}
        <div className="admin-page-content">
          <Outlet />
        </div>

      </main>

    </div>
  );
};

export default DashboardLayout;
