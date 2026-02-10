// server/src/scripts/seedUsers.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

const USERS = [
  { name: "Admin User", email: "admin@test.com", password: "adminpassword", role: "ADMIN" },
  { name: "Test Manager", email: "manager@test.com", password: "managerpassword", role: "MANAGER" },
  { name: "Test Employee", email: "employee@test.com", password: "employeepassword", role: "EMPLOYEE" },
];

async function main() {
  if (!process.env.MONGO_URI) {
    console.error("Missing MONGO_URI in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI, {});

  try {
    console.log("Connected to Mongo. Seeding users...");

    for (const u of USERS) {
      // delete existing same-email user if present
      await User.deleteOne({ email: u.email });
      // create with plain password so schema pre-save hashes it
      const created = await User.create(u);
      console.log(`✔ Created ${u.role}: ${created.email}`);
    }

    console.log("Seeding complete. Exiting.");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

main();
