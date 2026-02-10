// src/pages/CreateRequest.jsx
import { useState, useContext } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function CreateRequest() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [statusMsg, setStatusMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  // quick client-side guard
  if (!user || user.role !== "EMPLOYEE") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black/90 to-gray-900 p-6">
        <div className="max-w-4xl mx-auto text-center text-gray-300 p-8">
          <p className="text-sm">You do not have permission to create requests.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);

    try {
      const res = await api.post(
        "/requests",
        { title: title.trim(), description: description.trim(), amount: Number(amount) },
      );
      setStatusMsg({ type: "success", text: `Request created! ID: ${res.data._id}` });
      setTitle("");
      setDescription("");
      setAmount("");
      // optionally navigate to dashboard or My Requests
      setTimeout(() => navigate("/dashboard"), 900);
    } catch (err) {
      console.error("Create request error:", err);
      setStatusMsg({
        type: "error",
        text: err.response?.data?.message || "Error creating request",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black/90 to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-xl p-6 rounded-2xl bg-white/4 backdrop-blur-md border border-white/6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white text-xl font-semibold">Create Purchase Request</h2>
            <p className="text-gray-400 text-sm">Submit a procurement request for approval.</p>
          </div>
        </div>

        {statusMsg && (
          <div className={`p-3 rounded-md mb-4 ${statusMsg.type === "success" ? "bg-green-600/20 border border-green-600 text-white" : "bg-red-600/10 border border-red-600 text-red-300"}`}>
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., New MacBook"
              required
              className="mt-1 w-full p-3 rounded-lg bg-transparent border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/10"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain why this purchase is needed"
              required
              rows={4}
              className="mt-1 w-full p-3 rounded-lg bg-transparent border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/10"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount in USD"
              required
              min="0"
              className="mt-1 w-48 p-3 rounded-lg bg-transparent border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/10"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition disabled:opacity-60"
            >
              {loading ? "Creating..." : "Submit Request"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 rounded-lg bg-transparent border border-white/10 text-gray-300 hover:bg-white/6"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
