const db = require("../config/db");
const { sendOTP } = require("../utils/sendMail");

// ================== SEND OTP ==================
exports.sendTransferOTP = async (req, res) => {
  try {
    const { userId } = req.body;

    console.log("🔥 SEND OTP API HIT");

    if (!userId) {
      return res.status(400).json({ message: "User ID missing ❌" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    const [[user]] = await db.query(
      "SELECT email, username FROM users WHERE id = ?",
      [userId]
    );

    if (!user) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    // 💾 SAVE OTP
    await db.query(
      "UPDATE users SET otp = ?, otp_expiry = DATE_ADD(NOW(), INTERVAL 5 MINUTE) WHERE id = ?",
      [otp, userId]
    );

    // 📧 SEND MAIL
    await sendOTP(user.email, otp, user.username);

    res.json({ message: "OTP Sent ✅" });

  } catch (err) {
    console.error("❌ OTP ERROR:", err);
    res.status(500).json({ message: "OTP error ❌" });
  }
};

// ================== VERIFY + TRANSFER ==================
exports.verifyAndTransfer = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { userId, otp, toUserRefId } = req.body;
    const amount = Number(req.body.amount);

    console.log("🔥 TRANSFER START");

    if (!userId || !amount || !toUserRefId) {
      throw new Error("Invalid input ❌");
    }

    await connection.beginTransaction();

    // 🔐 OTP CHECK
    const [[user]] = await connection.query(
      "SELECT otp, otp_expiry, username, ref_id FROM users WHERE id = ?",
      [userId]
    );

    if (!user || user.otp != otp) {
      throw new Error("Invalid OTP ❌");
    }

    if (new Date(user.otp_expiry) < new Date()) {
      throw new Error("OTP Expired ⏳");
    }

    const senderName = user.username;
    const senderRefId = user.ref_id;

    // 🔍 GET RECEIVER USING REF_ID
    const [[receiver]] = await connection.query(
      "SELECT id, username, ref_id, email FROM users WHERE ref_id = ?",
      [toUserRefId]
    );

    if (!receiver) {
      throw new Error("Receiver not found ❌");
    }

    if (receiver.id === userId) {
      throw new Error("Cannot transfer to yourself ❌");
    }

    // 💰 SENDER BALANCE
    // 💰 SENDER PURCHASE BALANCE
// 💰 SENDER PURCHASE BALANCE
const [[wallet]] = await connection.query(
  "SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?",
  [userId]
);

const currentBalance = Number(wallet?.pur_wallet || 0);

if (currentBalance < amount) {
  throw new Error("Insufficient Balance ❌");
}

const newBalance = currentBalance - amount;

// ➖ DEDUCT FROM SENDER
await connection.query(
  "UPDATE purchase_wallet SET pur_wallet = ? WHERE user_id = ?",
  [newBalance, userId]
);

// ➕ ADD TO RECEIVER
await connection.query(
  `UPDATE purchase_wallet 
   SET pur_wallet = pur_wallet + ?, 
       tot_wallet = tot_wallet + ? 
   WHERE user_id = ?`,
  [amount, amount, receiver.id]
);

    // ➕ ADD TO RECEIVER PURCHASE WALLET
    await connection.query(
      `UPDATE purchase_wallet 
       SET pur_wallet = pur_wallet + ?, 
           tot_wallet = tot_wallet + ? 
       WHERE user_id = ?`,
      [amount, amount, receiver.id]
    );

    // 🧾 INSERT TRANSACTION (IMPORTANT 🔥)
    await connection.query(
      `INSERT INTO wallet_transactions 
       (from_user_id, to_user_id, amount) 
       VALUES (?, ?, ?)`,
      [userId, receiver.id, amount,'fund_transfer']
    );

    // 🧹 CLEAR OTP
    await connection.query(
      "UPDATE users SET otp = NULL, otp_expiry = NULL WHERE id = ?",
      [userId]
    );

    // 📧 EMAIL (name + ref_id 🔥)
    await sendOTP(
      receiver.email,
      `₹${amount} received from ${senderName} (${senderRefId})`,
      receiver.username
    );

    await connection.commit();

    res.json({ message: "Transfer Successful ✅" });

  } catch (err) {
    await connection.rollback();
    console.error("❌ ERROR:", err.message);
    res.status(400).json({ message: err.message });
  } finally {
    connection.release();
  }
};
// ================== SENT HISTORY ==================
exports.getSentHistory = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(`
      SELECT 
        wt.amount,
        wt.created_at,
        u.username AS receiver_name,
        u.ref_id AS receiver_ref
      FROM wallet_transactions wt
      JOIN users u ON wt.to_user_id = u.id
      WHERE wt.from_user_id = ?
      ORDER BY wt.id DESC
    `, [userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ================== RECEIVED HISTORY ==================
exports.getReceivedHistory = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(`
      SELECT 
        wt.amount,
        wt.created_at,
        u.username AS sender_name,
        u.ref_id AS sender_ref
      FROM wallet_transactions wt
      JOIN users u ON wt.from_user_id = u.id
      WHERE wt.to_user_id = ?
      ORDER BY wt.id DESC
    `, [userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};