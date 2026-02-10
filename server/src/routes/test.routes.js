const express = require("express");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const router = express.Router();

router.get(
  "/manager-only",
  auth,
  role("MANAGER"),
  (req, res) => {
    res.json({
      message: "Welcome Manager",
      user: req.user,
    });
  }
);

module.exports = router;
