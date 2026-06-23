const db = require("../config/db");
exports.addIncome = async (req, res) => {
  try {
    const { ref_id, amount } = req.body;

    // 🔥 GET userId from ref_id
    const [[user]] = await db.query("SELECT id FROM users WHERE ref_id = ?", [
      ref_id,
    ]);

    if (!user) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    const userId = user.id;

    const earningTable = `earning_wallet_${userId}`;

    await db.query(
      `UPDATE ${earningTable} 
       SET pur_wallet = pur_wallet + ?, 
           tot_wallet = tot_wallet + ? 
       WHERE user_id = ?`,
      [amount, amount, userId],
    );

    res.json({ message: "Income Added ✅" });
  } catch (err) {
    console.error("❌ Add income error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.addPurchaseWallet = async (req, res) => {
  try {
    const { userId, amount } = req.body;

   const [[row]] = await db.query(
  "SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?",
  [userId]
);

res.json({
  balance: Number(row?.pur_wallet || 0),
});

    await db.query(
  `UPDATE purchase_wallet
   SET pur_wallet = pur_wallet + ?,
       tot_wallet = tot_wallet + ?
   WHERE user_id = ?`,
  [amount, amount, userId]
);

    res.json({ message: "Money added to purchase wallet ✅" });
  } catch (err) {
    console.error("❌ Add wallet error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// ✅ GET WALLET BALANCE
exports.getWalletBalance = async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query(
      "SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?",
      [userId]
    );

    const row = rows[0];   // ⭐ THIS LINE IMPORTANT

    res.json({
      balance: Number(row?.pur_wallet || 0),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ balance: 0 });
  }
};
//add

exports.getEarningBalance = async (req, res) => {
  const { userId } = req.params;

  try {
    const [[row]] = await db.query(
      `SELECT ear_wallet FROM earning_wallet WHERE user_id = ?`,
      [userId]
    );

    res.json({
      balance: Number(row?.ear_wallet || 0),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ balance: 0 });
  }
};