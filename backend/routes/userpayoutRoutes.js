const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ GET USER PURCHASE + ACTIVATION PAYOUT
router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    // 🔥 PURCHASE
    const [purchase] = await db.query(
      `
      SELECT 
        id,
        PL,
        PR,
        pairs,
        eligible_pair,
        amount,
        created_at,
        'purchase' AS type
      FROM purchase_pair
      WHERE user_id = ?
      `,
      [userId]
    );

    // 🔥 ACTIVATION
    const [activation] = await db.query(
      `
      SELECT 
        id,
        AL,
        AR,
        pairs,
        eligible_pair,
        amount,
        created_at,
        'activation' AS type
      FROM activation_pair
      WHERE user_id = ?
      `,
      [userId]
    );

    // 🔥 MERGE + SORT
    const combined = [...purchase, ...activation].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    res.json(combined);

  } catch (err) {
    console.error("❌ USER PAYOUT ERROR:", err);
    res.status(500).json({ error: "Failed to load payout" });
  }
});

module.exports = router;