// src/controllers/request.controller.js
const PurchaseRequest = require("../models/PurchaseRequest");
const AuditLog = require("../models/AuditLog");

// Create request (existing)
exports.createRequest = async (req, res) => {
  const { title, description, amount } = req.body;
  const request = await PurchaseRequest.create({
    title,
    description,
    amount,
    createdBy: req.user._id,
  });

  await AuditLog.create({
    action: "CREATED",
    request: request._id,
    user: req.user._id,
    notes: `Request created by ${req.user.role}`,
  });

  res.status(201).json(request);
};

// Get requests (role-based) — used for manager pending list and employee "my requests"
exports.getRequests = async (req, res) => {
  let requests;
  if (req.user.role === "EMPLOYEE") {
    // show only this user's requests
    requests = await PurchaseRequest.find({ createdBy: req.user._id })
      .populate("createdBy", "name email role")
      .populate("approvedBy", "name email role")
      .sort({ createdAt: -1 });
  } else if (req.user.role === "MANAGER") {
    // managers primarily want pending items
    requests = await PurchaseRequest.find({ status: "PENDING" })
      .populate("createdBy", "name email role")
      .populate("approvedBy", "name email role")
      .sort({ createdAt: -1 });
  } else if (req.user.role === "ADMIN") {
    // admin sees everything
    requests = await PurchaseRequest.find()
      .populate("createdBy approvedBy", "name email role")
      .sort({ createdAt: -1 });
  }
  res.json(requests);
};

// New: recent requests for dashboard panel (role-aware)
exports.getRecentRequests = async (req, res) => {
  try {
    let requests;
    if (req.user.role === "EMPLOYEE") {
      // recent requests by this employee
      requests = await PurchaseRequest.find({ createdBy: req.user._id })
        .populate("createdBy", "name email role")
        .populate("approvedBy", "name email role")
        .sort({ createdAt: -1 })
        .limit(9);
    } else if (req.user.role === "MANAGER") {
      // manager sees pending first; then latest processed (combined)
      const pending = await PurchaseRequest.find({ status: "PENDING" })
        .populate("createdBy", "name email role")
        .populate("approvedBy", "name email role")
        .sort({ createdAt: -1 })
        .limit(6);

      const recentProcessed = await PurchaseRequest.find({ status: { $in: ["APPROVED", "REJECTED"] } })
        .populate("createdBy", "name email role")
        .populate("approvedBy", "name email role")
        .sort({ updatedAt: -1 })
        .limit(6);

      // Combine, but avoid duplicates
      const ids = new Set();
      requests = [];
      for (const r of [...pending, ...recentProcessed]) {
        if (!ids.has(String(r._id))) {
          ids.add(String(r._id));
          requests.push(r);
        }
      }
      requests = requests.slice(0, 9);
    } else {
      // admin: latest requests in the system
      requests = await PurchaseRequest.find()
        .populate("createdBy approvedBy", "name email role")
        .sort({ createdAt: -1 })
        .limit(12);
    }

    return res.json(requests);
  } catch (err) {
    console.error("Error fetching recent requests:", err);
    return res.status(500).json({ message: "Error fetching recent requests" });
  }
};

// Approve / Reject (existing) — unchanged except ensure populate on return if desired
exports.approveRequest = async (req, res) => {
  const request = await PurchaseRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ message: "Request not found" });
  if (request.status !== "PENDING") return res.status(400).json({ message: "Request already processed" });

  request.status = "APPROVED";
  request.approvedBy = req.user._id;
  await request.save();

  await AuditLog.create({
    action: "APPROVED",
    request: request._id,
    user: req.user._id,
    notes: `Approved by ${req.user.name}`,
  });

  const populated = await PurchaseRequest.findById(request._id).populate("createdBy approvedBy", "name email role");
  res.json(populated);
};

exports.rejectRequest = async (req, res) => {
  const request = await PurchaseRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ message: "Request not found" });
  if (request.status !== "PENDING") return res.status(400).json({ message: "Request already processed" });

  request.status = "REJECTED";
  request.approvedBy = req.user._id;
  await request.save();

  await AuditLog.create({
    action: "REJECTED",
    request: request._id,
    user: req.user._id,
    notes: `Rejected by ${req.user.name}`,
  });

  const populated = await PurchaseRequest.findById(request._id).populate("createdBy approvedBy", "name email role");
  res.json(populated);
};
