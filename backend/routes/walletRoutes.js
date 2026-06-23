const express = require("express");
const router = express.Router();
const db = require("../config/db");
const {
  getWalletBalance,
  getEarningBalance
} = require("../controllers/walletController");

const {
  internalTransfer
} = require("../controllers/transactionController");
router.get("/balance/:userId", getWalletBalance);
router.post("/internal-transfer", internalTransfer);
// ✅ GET USER WALLET BALANCE
router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const [[row]] = await db.query(
      "SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?",
      [userId]
    );

    res.json({
      pur_wallet: row?.pur_wallet || 0
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Wallet fetch failed" });
  }
});

router.get("/earning/:userId", getEarningBalance);
router.get("/transactions/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT * FROM wallet_transactions
       WHERE from_user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error" });
  }
});
router.get("/admin/internal-transfers", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        wt.id,
        wt.user_id,
        u.username AS name,
        wt.amount,
        wt.status,
        wt.created_at
      FROM wallet_transactions wt
      JOIN users u ON u.id = wt.user_id
      WHERE wt.type = 'internal_transfer'
      ORDER BY wt.created_at DESC
    `);

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching admin transactions" });
  }
});
router.get("/purchase/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const [[row]] = await db.query(
      "SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?",
      [userId]
    );

    res.json({
      balance: Number(row?.pur_wallet || 0),
    });

  } catch (err) {
    res.status(500).json({ balance: 0 });
  }
});
module.exports = router;