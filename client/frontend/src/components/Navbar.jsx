import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // minimal top bar when not logged-in (no nav)
  if (!user) return null;

  return (
    <nav className="w-full bg-transparent py-4">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="text-white font-semibold text-lg">
            ProcurementApp
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <Link className="text-gray-300 hover:text-white" to="/dashboard">Dashboard</Link>

            {user.role === "EMPLOYEE" && (
              <Link className="text-gray-300 hover:text-white" to="/create-request">Create</Link>
            )}

            {user.role === "MANAGER" && (
              <Link className="text-gray-300 hover:text-white" to="/manager-approvals">Approvals</Link>
            )}

            {user.role === "ADMIN" && (
              <>
                <Link className="text-gray-300 hover:text-white" to="/admin-panel">Admin</Link>
                <Link className="text-gray-300 hover:text-white" to="/audit-log">Audit</Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-300">
            <div className="font-medium text-white">{user.name}</div>
            <div className="text-xs text-gray-400">{user.role}</div>
          </div>
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded-md bg-white/6 hover:bg-white/10 text-white"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
