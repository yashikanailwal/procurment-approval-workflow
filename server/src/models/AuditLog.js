const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema({
  action: { type: String, required: true }, // e.g., CREATED, APPROVED, REJECTED
  request: { type: mongoose.Schema.Types.ObjectId, ref: "PurchaseRequest" },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  timestamp: { type: Date, default: Date.now },
  notes: String,
});

module.exports = mongoose.model("AuditLog", auditLogSchema);
