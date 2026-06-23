const express = require("express");
const router = express.Router();

const {
  generatePurchasePairs,
  generateActivationPairs,
  getPurchasePairs,
  getActivationPairs,
  getAllPurchasePairs,
  getAllActivationPairs
} = require("../controllers/pairController");


// ================= RUN BUTTON =================

router.post("/run-purchase", async (req, res) => {
  await generatePurchasePairs();
  res.json({ success: true });
});

router.post("/run-activation", async (req, res) => {
  try {
    await generateActivationPairs();
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});


// ================= ADMIN ALL =================
// MUST COME FIRST

router.get("/purchase", getAllPurchasePairs);
router.get("/activation", getAllActivationPairs);


// ================= USER HISTORY =================
// MUST COME AFTER

router.get("/purchase/:userId", getPurchasePairs);
router.get("/activation/:userId", getActivationPairs);


module.exports = router;