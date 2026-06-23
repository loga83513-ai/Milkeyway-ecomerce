const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ GET USER EARNING WALLET
router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const [rows] = await db.query(
      `SELECT ear_wallet, tot_wallet 
       FROM earning_wallet 
       WHERE user_id = ?`,
      [userId]
    );

    if (rows.length === 0) {
      return res.json({
        ear_wallet: 0,
        tot_wallet: 0
      });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("WALLET ERROR:", err);
    res.status(500).json({ error: "Failed to load wallet" });
  }
});

module.exports = router;