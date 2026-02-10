import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function AdminPanel() {
    const [requests, setRequests] = useState([]);

    const fetchRequests = async () => {
        const res = await api.get("/requests");
        setRequests(res.data);
    };

    useEffect(() => { fetchRequests(); }, []);

    const statusColor = (status) => {
        switch (status) {
            case "PENDING": return "bg-yellow-200 text-yellow-800";
            case "APPROVED": return "bg-green-200 text-green-800";
            case "REJECTED": return "bg-red-200 text-red-800";
            default: return "bg-gray-200 text-gray-800";
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4">
            <Link to="/audit-log" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 mt-4 inline-block">
                View Audit Logs
            </Link>

            <h1 className="text-2xl font-bold mb-4">All Requests (Admin)</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {requests.length === 0 && <p>No requests found.</p>}
                {requests.map(req => (
                    <div key={req._id} className="border rounded-lg p-4 shadow hover:shadow-md transition">
                        <h3 className="font-bold">{req.title}</h3>
                        <p className="text-gray-700">{req.description}</p>
                        <p className="font-semibold mt-1">Amount: ${req.amount}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-sm font-semibold mt-2 ${statusColor(req.status)}`}>
                            {req.status}
                        </span>
                        <p className="text-gray-600 text-sm mt-1">Created by: {req.createdBy.name}</p>
                        <p className="text-gray-600 text-sm">Processed by: {req.approvedBy?.name || "Not yet"}</p>
                        <p className="text-gray-500 text-xs mt-1">Created At: {new Date(req.createdAt).toLocaleString()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
