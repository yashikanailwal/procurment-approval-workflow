const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const AuditLog = require("../models/AuditLog");

router.get("/", auth, role("ADMIN"), async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .populate("user", "name email role")
      .populate("request", "title status amount")
      .sort({ timestamp: -1 }); // newest first
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching audit logs" });
  }
});

module.exports = router;
