// src/pages/AuditLog.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AuditLog() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const fetchLogs = async () => {
    try {
      const res = await api.get("/audit");
      setLogs(res.data || []);
    } catch (err) {
      console.error(err);
      setLogs([]);
    }
  };

  useEffect(() => { fetchLogs(); }, []);

  const filteredLogs = logs.filter(log => filter === "ALL" || log.action === filter);

  const actionColor = (action) => {
    switch(action){
      case "CREATED": return "bg-blue-600 text-white";
      case "APPROVED": return "bg-green-600 text-white";
      case "REJECTED": return "bg-red-600 text-white";
      default: return "bg-gray-600 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black/90 to-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">Audit Logs</h1>

        <div className="flex gap-2 mb-4">
          {["ALL","CREATED","APPROVED","REJECTED"].map(a => (
            <button key={a} onClick={()=>setFilter(a)} className={`px-3 py-1 rounded ${filter===a ? "bg-white/10 text-white" : "bg-white/6 text-gray-200"}`}>
              {a}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLogs.length === 0 && <p className="text-gray-400">No logs found.</p>}
          {filteredLogs.map(log => (
            <div key={log._id} className="bg-white/4 border border-white/6 p-4 rounded-xl shadow-md">
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-sm font-semibold ${actionColor(log.action)}`}>{log.action}</span>
                <div className="text-xs text-gray-300">{new Date(log.timestamp).toLocaleString()}</div>
              </div>

              <h3 className="text-white font-semibold mt-3">{log.request?.title || "Request"}</h3>
              <p className="text-gray-300 text-sm mt-1">Request Status: <span className="font-medium text-gray-100">{log.request?.status || "N/A"}</span></p>
              <p className="text-gray-300 mt-2">{log.notes}</p>

              <div className="mt-3 text-sm text-gray-300">
                <div>By: <span className="font-medium text-white">{log.user?.name || "Unknown"}</span> ({log.user?.role || "-"})</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
