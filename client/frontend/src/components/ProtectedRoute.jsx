// src/components/ProtectedRoute.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // logged in but wrong role
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/90 to-gray-900">
        <div className="max-w-md p-6 rounded-xl bg-white/4 backdrop-blur-md border border-white/6 text-center">
          <h3 className="text-white font-semibold">Access Denied</h3>
          <p className="text-gray-300 mt-2">Your account ({user.role}) doesn't have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
