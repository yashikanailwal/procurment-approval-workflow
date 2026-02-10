import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black/95 to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl p-10 rounded-3xl bg-white/6 backdrop-blur-2xl border border-white/8 shadow-xl">
        <header className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2 tracking-tight">
            Procurement Approval Workflow
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Role-based procurement approvals with immutable audit logs and a clean dark glass UI — a compact MERN demo built for portfolio & resume.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/4 border border-white/6">
              <h3 className="text-white font-semibold">Quick features</h3>
              <ul className="text-gray-300 text-sm mt-2 space-y-1">
                <li>• Role-based access (Employee / Manager / Admin)</li>
                <li>• Audit logging for compliance</li>
                <li>• JWT-in-cookie auth & secure endpoints</li>
                <li>• Polished dark glass UI (Tailwind)</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Link
                to="/login"
                className="flex-1 text-center px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition"
              >
                Sign in
              </Link>

              <a
                href="https://github.com/your-username/your-repo" // change before pushing
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-lg bg-transparent border border-white/8 text-gray-300 hover:bg-white/6"
              >
                View on GitHub
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/4 border border-white/6">
            <h4 className="text-white font-semibold mb-3">Demo accounts</h4>
            <div className="text-gray-300 text-sm space-y-2">
              <div><strong>Admin</strong> — <span className="text-gray-100">admin@test.com</span> / <span className="text-gray-100">adminpassword</span></div>
              <div><strong>Manager</strong> — <span className="text-gray-100">manager@test.com</span> / <span className="text-gray-100">managerpassword</span></div>
              <div><strong>Employee</strong> — <span className="text-gray-100">employee@test.com</span> / <span className="text-gray-100">employeepassword</span></div>
            </div>

            <div className="mt-4 text-xs text-gray-400">
              These accounts are seeded by the server seed script (`server/src/scripts/seedUsers.js`). Remove the script before production.
            </div>
          </div>
        </main>

        <footer className="mt-6 text-center text-gray-400 text-xs">
          Built with MERN • Tailwind • For demo & resume
        </footer>
      </div>
    </div>
  );
}
