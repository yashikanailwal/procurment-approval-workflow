import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ManagerApprovals() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const res = await api.get("/requests");
    setRequests(res.data);
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleAction = async (id, action) => {
    try {
      await api.patch(`/requests/${id}/${action}`);
      fetchRequests();
    } catch (err) { console.error(err); }
  };

  const statusColor = (status) => {
    switch(status){
      case "PENDING": return "bg-yellow-200 text-yellow-800";
      case "APPROVED": return "bg-green-200 text-green-800";
      case "REJECTED": return "bg-red-200 text-red-800";
      default: return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Pending Approvals</h1>
      {requests.length === 0 && <p>No pending requests.</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {requests.map(req => (
          <div key={req._id} className="border rounded-lg p-4 shadow hover:shadow-md transition">
            <h3 className="font-bold">{req.title}</h3>
            <p className="text-gray-700">{req.description}</p>
            <p className="font-semibold mt-1">Amount: ${req.amount}</p>
            <p className="text-gray-600 text-sm">Created by: {req.createdBy.name}</p>
            <span className={`inline-block px-2 py-1 rounded-full text-sm font-semibold mt-2 ${statusColor(req.status)}`}>
              {req.status}
            </span>
            <div className="mt-2 flex gap-2">
              <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600" onClick={() => handleAction(req._id, "approve")}>
                Approve
              </button>
              <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600" onClick={() => handleAction(req._id, "reject")}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
