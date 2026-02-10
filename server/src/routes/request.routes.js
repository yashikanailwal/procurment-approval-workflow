// src/routes/request.routes.js
const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const {
  createRequest,
  getRequests,
  getRecentRequests,
  approveRequest,
  rejectRequest,
} = require("../controllers/request.controller");

// Employee creates request
router.post("/", auth, role("EMPLOYEE"), createRequest);

// Employee / Manager / Admin lists requests (role-filtered)
router.get("/", auth, role("EMPLOYEE", "MANAGER", "ADMIN"), getRequests);

// New: recent requests for dashboard panel
router.get("/recent", auth, role("EMPLOYEE", "MANAGER", "ADMIN"), getRecentRequests);

// Manager actions
router.patch("/:id/approve", auth, role("MANAGER"), approveRequest);
router.patch("/:id/reject", auth, role("MANAGER"), rejectRequest);

module.exports = router;
