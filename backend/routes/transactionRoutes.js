const express = require("express");
const router = express.Router();

// ✅ transaction controller
const {
  internalTransfer,
  getInternalHistory,
  getFundHistory
} = require("../controllers/transactionController");

// ✅ peer controller
const {
  sendTransferOTP,
  verifyAndTransfer,
  getSentHistory,
  getReceivedHistory
} = require("../controllers/peerTransferController");

// routes
router.post("/send-otp", sendTransferOTP);
router.post("/verify-transfer", verifyAndTransfer);
router.post("/internal-transfer", internalTransfer);

// ✅ history
router.get("/sent/:userId", getSentHistory);
router.get("/received/:userId", getReceivedHistory);
router.get("/internal-history/:userId", getInternalHistory);
// 🔥 ADD THIS


router.get("/fund-history/:userId", getFundHistory);
module.exports = router;