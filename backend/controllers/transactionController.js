const db = require("../config/db");
const { sendOTP } = require("../utils/sendMail");

// ================== SEND OTP ==================
exports.sendTransferOTP = async (req, res) => {
  try {
    const { userId } = req.body;

    console.log("🔥 SEND OTP API HIT");
    console.log("👉 userId:", userId);

    if (!userId) {
      return res.status(400).json({ message: "User ID missing ❌" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    const [[user]] = await db.query(
      "SELECT email, username FROM users WHERE id = ?",
      [userId]
    );

    console.log("👤 User Data:", user);

    if (!user) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    console.log("📧 Sending OTP to:", user.email);

    // save OTP
    await db.query(
      "UPDATE users SET otp = ?, otp_expiry = DATE_ADD(NOW(), INTERVAL 5 MINUTE) WHERE id = ?",
      [otp, userId]
    );

    // send mail
    await sendOTP(user.email, otp, user.username);

    console.log("✅ OTP Email Sent");

    res.json({ message: "OTP Sent ✅" });

  } catch (err) {
    console.error("❌ OTP ERROR:", err);
    res.status(500).json({ message: "OTP error ❌" });
  }
};



// ================== VERIFY + TRANSFER ==================
exports.internalTransfer = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { userId, otp } = req.body;
    const amount = Number(req.body.amount);

    console.log("🔥 TRANSFER START");

    // ✅ FIXED VALIDATION
    if (!userId || !amount || amount <= 0 || isNaN(amount)) {
      throw new Error("Invalid input ❌");
    }

    await connection.beginTransaction();

    // 🔐 OTP CHECK
    const [[user]] = await connection.query(
      "SELECT otp, otp_expiry FROM users WHERE id = ?",
      [userId]
    );

    if (!user || user.otp != otp) {
      throw new Error("Invalid OTP ❌");
    }

    if (new Date(user.otp_expiry) < new Date()) {
      throw new Error("OTP Expired ⏳");
    }

    // 💰 GET BALANCE
    const [[earning]] = await connection.query(
      "SELECT ear_wallet FROM earning_wallet WHERE user_id = ?",
      [userId]
    );

    const currentBalance = Number(earning?.ear_wallet || 0);

    if (currentBalance < 100) {
      throw new Error("Minimum balance ₹100 ❌");
    }

    if (amount < 100) {
      throw new Error("Minimum transfer ₹100 ❌");
    }

    if (currentBalance < amount) {
      throw new Error("Insufficient Balance ❌");
    }

    const newBalance = currentBalance - amount;

    // ➖ DEDUCT
    await connection.query(
      "UPDATE earning_wallet SET ear_wallet = ? WHERE user_id = ?",
      [newBalance, userId]
    );

    // ➕ ADD PURCHASE
    await connection.query(
      `UPDATE purchase_wallet 
       SET pur_wallet = pur_wallet + ?, 
           tot_wallet = tot_wallet + ? 
       WHERE user_id = ?`,
      [amount, amount, userId]
    );

    // 🧹 CLEAR OTP
    await connection.query(
      "UPDATE users SET otp = NULL, otp_expiry = NULL WHERE id = ?",
      [userId]
    );

    // 🧾 SAVE HISTORY
    await connection.query(
      `INSERT INTO wallet_transactions (from_user_id, amount, method, status)
       VALUES (?, ?, ?, ?)`,
      [userId, amount, "internal_transfer", "success"]
    );

    await connection.commit();

    res.json({ message: "Transfer Successful ✅" });

  } catch (err) {
    await connection.rollback();

    console.error("❌ ERROR:", err.message);

    res.status(400).json({
      message: err.message || "Transfer Failed ❌",
    });

  } finally {
    connection.release();
  }
};


exports.getInternalHistory = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(
      `SELECT amount, created_at, status
       FROM wallet_transactions
       WHERE from_user_id = ? 
       AND method = 'internal_transfer'
       ORDER BY id DESC`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error ❌" });
  }
};
// 🔥 FUND TRANSFER HISTORY
exports.getFundHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    console.log("USER ID:", userId);

    const [rows] = await db.query(`
      SELECT 
        t.id,
        u1.username AS sender_name,
        u2.username AS receiver_name,
        t.amount,
        t.created_at
      FROM wallet_transactions t
      LEFT JOIN users u1 ON t.from_user_id = u1.id
      LEFT JOIN users u2 ON t.to_user_id = u2.id
      WHERE 
        (t.from_user_id = ? OR t.to_user_id = ?)
        AND LOWER(TRIM(t.method)) = 'fund_transfer'
      ORDER BY t.created_at DESC
    `, [userId, userId]);

    console.log("DB RESULT:", rows);

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};