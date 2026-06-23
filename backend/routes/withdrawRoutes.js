const db = require("../config/db");
const express = require("express");
const router = express.Router();
const {
  createWithdraw,
  getUserWithdraw,
  getAllWithdraw,
  updateWithdrawStatus,getPendingWithdraw,
  getCompletedWithdraw
} = require("../controllers/withdrawController");
router.get("/all", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM withdraw_requests ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/request", createWithdraw);
router.get("/user/:id", getUserWithdraw);
router.get("/admin/all", getAllWithdraw);
router.put("/update/:id", updateWithdrawStatus);
router.get("/user/pending/:id", getPendingWithdraw);
router.get("/user/completed/:id", getCompletedWithdraw);

module.exports = router;