const express = require("express");
const router = express.Router();

const {
  createFundRequest,
  getUserRequests,
  getAllRequests,
  updateStatus,
} = require("../controllers/fundRequestController");

// ✅ CREATE
router.post("/", createFundRequest);

// ✅ USER HISTORY
router.get("/user/:userId", getUserRequests);

// ✅ ADMIN ALL
router.get("/admin/all", getAllRequests);

// ✅ UPDATE STATUS
router.put("/update/:id", updateStatus);

module.exports = router;