import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const user = await login(email.trim(), password);
    setLoading(false);
    if (!user) {
      alert("Login failed. Check your credentials or backend.");
      return;
    }
    // Role-based redirect (dashboard is role-aware too)
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="w-full max-w-sm p-8 rounded-2xl bg-white/4 backdrop-blur-md border border-white/6 shadow-2xl">
        <h1 className="text-2xl font-semibold text-white text-center mb-6">Sign in</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              className="mt-1 w-full p-3 rounded-lg bg-transparent border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/20"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              className="mt-1 w-full p-3 rounded-lg bg-transparent border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/20"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            disabled={loading}
            className="w-full py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-xs text-gray-400 text-center mt-2">Use seeded accounts: admin@test.com / adminpassword</p>
        </form>
      </div>
    </div>
  );
}
