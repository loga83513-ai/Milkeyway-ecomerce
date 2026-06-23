const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const { getUpi, saveUpi } = require("../controllers/upiController");

// GET
router.get("/:userId", getUpi);

// POST
router.post("/:userId", upload.single("qr_image"), saveUpi);

module.exports = router;