const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getBankDetails,
  saveBankDetails
} = require("../controllers/bankController");

// GET
router.get("/:userId", getBankDetails);

// POST (WITH IMAGE)
router.post("/:userId", upload.single("qr_image"), saveBankDetails);

module.exports = router;