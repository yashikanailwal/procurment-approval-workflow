import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { Link } from "react-router-dom";

// small util for badge classes
const badgeClass = (status) =>
  status === "PENDING" ? "bg-yellow-400 text-black" :
  status === "APPROVED" ? "bg-green-400 text-black" :
  "bg-red-400 text-black";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get("/requests");
      setRequests(res.data || []);
    } catch (err) {
      console.error(err);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchRequests();
  }, [user]);

  // compute stats
  const total = requests.length;
  const pending = requests.filter(r => r.status === "PENDING").length;
  const approved = requests.filter(r => r.status === "APPROVED").length;
  const rejected = requests.filter(r => r.status === "REJECTED").length;

  // role-aware quick links
  const QuickActions = () => (
    <div className="flex flex-wrap gap-3">
      {user.role === "EMPLOYEE" && <Link to="/create-request" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10 text-white">Create Request</Link>}
      {user.role === "MANAGER" && <Link to="/manager-approvals" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10 text-white">Pending Approvals</Link>}
      {user.role === "ADMIN" && <>
        <Link to="/admin-panel" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10 text-white">Admin Panel</Link>
        <Link to="/audit-log" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10 text-white">View Audit Logs</Link>
      </>}
      <Link to="/dashboard" className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/10 text-white">Refresh</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-black/90 to-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6 mb-6 items-start">
          {/* left: welcome + stats */}
          <div className="flex-1 bg-white/4 backdrop-blur-md border border-white/6 p-6 rounded-2xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white text-2xl font-semibold">Welcome back, {user.name}</h2>
                <p className="text-gray-400 mt-1">Role: <span className="font-medium text-gray-200">{user.role}</span></p>
              </div>
              <div>
                <QuickActions />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
              <StatCard title="Total" value={total} />
              <StatCard title="Pending" value={pending} accent="yellow" />
              <StatCard title="Approved" value={approved} accent="green" />
              <StatCard title="Rejected" value={rejected} accent="red" />
            </div>
          </div>

          {/* right: recent / quick panel */}
          <div className="w-full md:w-80 bg-white/4 backdrop-blur-md border border-white/6 p-4 rounded-2xl shadow-lg">
            <h3 className="text-white font-semibold mb-3">Quick Access</h3>
            <QuickActions />
            <hr className="my-4 border-white/6" />
            <h4 className="text-white font-semibold mb-2">Tips</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>• Create requests from the Create page.</li>
              <li>• Managers approve only when verified.</li>
              <li>• Admins can view all requests and audit logs.</li>
            </ul>
          </div>
        </div>

        {/* Recent requests list */}
        <div className="bg-white/4 backdrop-blur-md border border-white/6 p-6 rounded-2xl shadow-lg">
          <h3 className="text-white font-semibold mb-4">Recent Requests</h3>

          {loading && <p className="text-gray-400">Loading...</p>}
          {!loading && requests.length === 0 && <p className="text-gray-400">No requests yet</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {requests.slice(0, 9).map(req => (
              <div key={req._id} className="p-4 rounded-xl border border-white/6 bg-white/3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-white font-semibold">{req.title}</h4>
                    <p className="text-gray-300 text-sm">{req.description}</p>
                    <p className="text-gray-400 text-xs mt-2">By: {req.createdBy?.name || 'Unknown'}</p>
                  </div>
                  <div className="text-right">
                    <div className={`px-3 py-1 rounded-full text-sm ${badgeClass(req.status)}`}>{req.status}</div>
                    <div className="text-gray-400 text-xs mt-2">{new Date(req.createdAt).toLocaleString()}</div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  {/* quick actions but disabled for non-manager */}
                  {user.role === "MANAGER" && (
                    <>
                      <button onClick={async ()=>{ await api.patch(`/requests/${req._id}/approve`); fetchRequests(); }}
                        className="px-3 py-1 rounded bg-green-600 text-white text-sm">Approve</button>
                      <button onClick={async ()=>{ await api.patch(`/requests/${req._id}/reject`); fetchRequests(); }}
                        className="px-3 py-1 rounded bg-red-600 text-white text-sm">Reject</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// small stat card component
function StatCard({ title, value, accent }) {
  const accentClass = accent === "green" ? "bg-green-400 text-black" :
    accent === "yellow" ? "bg-yellow-400 text-black" :
    accent === "red" ? "bg-red-400 text-black" : "bg-white/10 text-white";

  return (
    <div className="p-4 rounded-xl bg-white/3 border border-white/6 flex flex-col items-start">
      <div className="text-xs text-gray-300">{title}</div>
      <div className={`mt-2 text-2xl font-semibold ${accent ? 'text-white' : 'text-white'}`}>{value}</div>
      <div className={`mt-3 px-2 py-1 rounded-full ${accentClass} text-sm font-medium`}>{title}</div>
    </div>
  );
}
