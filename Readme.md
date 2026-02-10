# Procurement Approval Workflow (MERN)

A compact MERN application implementing role-based procurement approvals (Employee → Manager → Admin), secure JWT-in-cookie auth, audit logging, and a polished dark glass UI (Tailwind). This repo is intended as a resume/demo project.

---

## Features
- Role-based access: `EMPLOYEE`, `MANAGER`, `ADMIN`
- Employee: create purchase requests
- Manager: approve / reject pending requests
- Admin: view all requests and audit logs
- AuditLog: immutable records of `CREATED` / `APPROVED` / `REJECTED`
- JWT authentication stored in httpOnly cookies
- Polished dark "liquid glass" UI (Tailwind CSS)

---

## Quick start (local)

> Assumes Node.js (v16+) and npm installed.

### 1) Clone
```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo

2) Backend (server)
cd server
cp .env.example .env        # open .env and set MONGO_URI + JWT_SECRET etc
npm install
npm run seed                # creates Admin / Manager / Employee demo accounts
npm run dev                 # starts server with nodemon (default PORT 5002)


Backend packages (main):

npm install express mongoose bcryptjs jsonwebtoken cookie-parser cors dotenv
# dev
npm install -D nodemon

3) Frontend (client)

Open a new terminal:

cd client
npm install
npm run dev                 # starts Vite dev server (default http://localhost:5173)


Frontend packages (main):

npm install react react-dom react-router-dom axios
# Tailwind (dev)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Seeded demo accounts

(Seed script: server/src/scripts/seedUsers.js)

Admin — admin@test.com / adminpassword

Manager — manager@test.com / managerpassword

Employee — employee@test.com / employeepassword

npm run seed deletes and recreates those three accounts (dev convenience only). Remove or guard the script in production.

Environment (server/.env.example)
PORT=5002
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/procurement_db?retryWrites=true&w=majority
JWT_SECRET=super_secret_jwt_key_change_me
JWT_EXPIRES_IN=1d
NODE_ENV=development


Important: do NOT commit your .env to GitHub. Add it to .gitignore.

Scripts

Server (server/package.json)

"scripts": {
  "dev": "nodemon src/server.js",
  "start": "node src/server.js",
  "seed": "node src/scripts/seedUsers.js"
}


Client (client/package.json)

"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}

API quick reference (prefix: /api)
Auth

POST /api/auth/login

Body: { "email": "...", "password": "..." }

Response: { user: { id, name, email, role } } and sets httpOnly cookie

POST /api/auth/register — optional (use with caution on public repos)

Requests

POST /api/requests — create (EMPLOYEE)

GET /api/requests — list (role-filtered)

GET /api/requests/recent — recent panel for dashboard (role-aware)

PATCH /api/requests/:id/approve — approve (MANAGER)

PATCH /api/requests/:id/reject — reject (MANAGER)

Audit

GET /api/audit — list audit logs (ADMIN)

Why keep /auth/register?

It's convenient during local dev to create users quickly. For a public demo/resume repo:

Keep it for convenience, but document it clearly

In production you should disable signup or require admin invites

Troubleshooting

401 on login

Ensure frontend sends cookies: Axios instance must use withCredentials: true

Backend CORS must allow credentials and correct origin

Seed script did not create users

Verify MONGO_URI in .env

Check seed logs: npm run seed prints created users

Passwords incorrect

Seed script uses plain passwords — Mongoose pre-save hook will hash them once