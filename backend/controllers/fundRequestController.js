const db = require("../config/db");

// ✅ CREATE REQUEST
exports.createFundRequest = async (req, res) => {
  try {
    const {
      user_id,
      payment_mode,
      bank_name,
      amount,
      txn_id,
      date,
      time,
    } = req.body;

    await db.query(
      `INSERT INTO fund_requests 
      (user_id, payment_mode, bank_name, amount, txn_id, date, time, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [user_id, payment_mode, bank_name, amount, txn_id, date, time]
    );

    res.json({ message: "Request Sent ✅" });

  } catch (err) {
    console.log("❌ CREATE ERROR:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ✅ USER HISTORY
exports.getUserRequests = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(
      "SELECT * FROM fund_requests WHERE user_id = ? ORDER BY id DESC",
      [userId]
    );

    res.json(rows);

  } catch (err) {
    console.log("❌ USER HISTORY ERROR:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ✅ ADMIN ALL REQUESTS
exports.getAllRequests = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        fr.*,
        u.username,
        u.id as user_id
      FROM fund_requests fr
      INNER JOIN users u 
        ON fr.user_id = u.id
      ORDER BY fr.id DESC
    `);

    res.json(rows);

  } catch (err) {
    console.error("❌ ADMIN FETCH ERROR:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ✅ UPDATE STATUS + WALLET UPDATE
exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // 🔍 1. Get request
    const [rows] = await connection.query(
      "SELECT * FROM fund_requests WHERE id = ?",
      [id]
    );

    if (!rows.length) {
      throw new Error("Request not found ❌");
    }

    const request = rows[0];

    // ❌ already approved check (optional but better)
    if (request.status === "approved") {
      await connection.rollback();
      return res.json({ message: "Already Approved ❌" });
    }

    // ✅🔥 IMPORTANT FIX → UPDATE STATUS IN DB
    await connection.query(
      "UPDATE fund_requests SET status = ? WHERE id = ?",
      [status, id]
    );

    // 💰 WALLET UPDATE
    if (status === "approved") {
      const { user_id, amount } = request;
      const amountValue = Number(amount);

      const [result] = await connection.query(
        `UPDATE purchase_wallet
         SET pur_wallet = pur_wallet + ?,
             tot_wallet = tot_wallet + ?
         WHERE user_id = ?`,
        [amountValue, amountValue, user_id]
      );

      if (result.affectedRows === 0) {
        throw new Error("Wallet row not found ❌");
      }
    }

    await connection.commit();

    res.json({ message: "Status Updated + Wallet Updated ✅" });

  } catch (err) {
    await connection.rollback();
    console.error("❌ UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });

  } finally {
    connection.release();
  }
};