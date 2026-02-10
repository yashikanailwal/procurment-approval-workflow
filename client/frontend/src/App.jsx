import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateRequest from "./pages/CreateRequest";
import ManagerApprovals from "./pages/ManagerApprovals";
import AdminPanel from "./pages/AdminPanel";
import AuditLog from "./pages/AuditLog";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";


import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Home />} />

          {/* Dashboard — any logged-in user */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE", "MANAGER", "ADMIN"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Employee-only page */}
          <Route
            path="/create-request"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <CreateRequest />
              </ProtectedRoute>
            }
          />

          {/* Manager-only page */}
          <Route
            path="/manager-approvals"
            element={
              <ProtectedRoute allowedRoles={["MANAGER"]}>
                <ManagerApprovals />
              </ProtectedRoute>
            }
          />

          {/* Admin-only page */}
          <Route
            path="/admin-panel"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          <Route
            path="/audit-log"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AuditLog />
              </ProtectedRoute>
            }
          />


          {/* Catch-all for unmatched routes */}
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
