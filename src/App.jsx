
import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import DashboardLayout from './Components/DashboardLayout';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import Customers from './Pages/Customers';
import Vendors from './Pages/Vendors';
import Subscriptions from './Pages/Subscriptions';
import Settings from './Pages/Settings';

const App = () => {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={2500} theme="light" />
      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Admin Dashboard Layout */}
        <Route
          path="/admin"
          element={<DashboardLayout />}
        >
          {/* Dashboard Home Page */}
          <Route
            index
            element={<Dashboard />}
          />
          <Route path="customers" element={<Customers />} />
          <Route path="tiffin-suppliers" element={<Vendors />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </Router>
  );
};

export default App;
