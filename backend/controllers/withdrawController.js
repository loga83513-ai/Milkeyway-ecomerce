const db = require("../config/db");

// 🔥 CREATE REQUEST
exports.createWithdraw = async (req, res) => {
  try {
    console.log("🔥 Withdraw API HIT");

    const { userId, amount } = req.body;

    console.log("DATA:", userId, amount);

    // ✅ VALIDATION
    if (!userId || !amount) {
      return res.status(400).json({
        message: "userId / amount missing ❌",
      });
    }

    // ✅ CHECK USER EXIST
    const [user] = await db.query("SELECT id FROM users WHERE id = ?", [
      userId,
    ]);

    if (user.length === 0) {
      return res.status(400).json({
        message: "Invalid user ❌",
      });
    }

    // ✅ INSERT
  // 🔥 GET REF_ID
const [userData] = await db.query(
  "SELECT ref_id FROM users WHERE id = ?",
  [userId]
);

const refId = userData[0]?.ref_id;

// ✅ INSERT WITH REF_ID
await db.query(
  "INSERT INTO withdraw_requests (user_id, ref_id, amount) VALUES (?, ?, ?)",
  [userId, refId, amount],
);

    res.json({ message: "Withdraw request sent ✅" });
  } catch (err) {
    console.error("❌ DB ERROR:", err);

    res.status(500).json({
      message: "DB Error",
      error: err.message,
    });
  }
};

// 📄 USER HISTORY
exports.getUserWithdraw = async (req, res) => {
  try {
    const userId = req.params.id;

    // 🔥 GET SETTINGS
    const [settings] = await db.query(
      "SELECT tds_percent, admin_charge FROM settings LIMIT 1",
    );

    const tdsPercent = settings[0]?.tds_percent || 0;
    const adminCharge = settings[0]?.admin_charge || 0;

    // 🔥 GET USER REQUESTS
    const [rows] = await db.query(
      "SELECT * FROM withdraw_requests WHERE user_id = ?",
      [userId],
    );

    // 🔥 CALCULATION
    const result = rows.map((r) => {
      const tds = (r.amount * tdsPercent) / 100;
      const adminChargeAmount = (r.amount * adminCharge) / 100;
const net_amount = r.amount - tds - adminChargeAmount;

      return {
        ...r,
        tds,
        adminCharge: adminChargeAmount,
        total_amount: net_amount,
      };
    });

    res.json(result);
  } catch (err) {
    console.error("User Withdraw Error:", err);
    res.status(500).json({ error: "Server Error" });
  }
};
exports.getPendingWithdraw = async (req, res) => {
  const userId = req.params.id;

  try {
    const [settings] = await db.query(
      "SELECT tds_percent, admin_charge FROM settings LIMIT 1",
    );

    const tdsPercent = settings[0]?.tds_percent || 0;
    const adminCharge = settings[0]?.admin_charge || 0;

    const [rows] = await db.query(
      "SELECT * FROM withdraw_requests WHERE user_id = ? AND status = 'pending'",
      [userId],
    );

    const result = rows.map((r) => {
      const tds = (r.amount * tdsPercent) / 100;
       const adminChargeAmount = (r.amount * adminCharge) / 100;
const net_amount = r.amount - tds - adminChargeAmount;

      return {
        ...r,
        tds,
        adminCharge: adminChargeAmount,
        total_amount: net_amount,
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Error" });
  }
};

exports.getCompletedWithdraw = async (req, res) => {
  const userId = req.params.id;

  try {
    const [settings] = await db.query(
      "SELECT tds_percent, admin_charge FROM settings LIMIT 1",
    );

    const tdsPercent = settings[0]?.tds_percent || 0;
    const adminCharge = settings[0]?.admin_charge || 0;

    const [rows] = await db.query(
      "SELECT * FROM withdraw_requests WHERE user_id = ? AND status = 'approved'",
      [userId],
    );

    const result = rows.map((r) => {
      const tds = (r.amount * tdsPercent) / 100;
     const adminChargeAmount = (r.amount * adminCharge) / 100;
const net_amount = r.amount - tds - adminChargeAmount;

      return {
        ...r,
        tds,
        adminCharge: adminChargeAmount,
        total_amount: net_amount,
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Error" });
  }
};
exports.getAllWithdraw = async (req, res) => {
  try {
    // 🔥 SETTINGS
    const [settings] = await db.query(
      "SELECT tds_percent, admin_charge FROM settings LIMIT 1",
    );

    const tdsPercent = settings[0]?.tds_percent || 0;
    const adminCharge = settings[0]?.admin_charge || 0;

    // 🔥 REQUESTS
    const [rows] = await db.query(`
      SELECT 
        wr.*,
        u.ref_id,
        u.name
      FROM withdraw_requests wr
      JOIN users u ON wr.user_id = u.id
      ORDER BY wr.id DESC
    `);

    // 🔥 CALCULATION
    const result = rows.map((r) => {
      const tds = (r.amount * tdsPercent) / 100;
      const adminChargeAmount = (r.amount * adminCharge) / 100;
const net_amount = r.amount - tds - adminChargeAmount;
      return {
        ...r,
        tds,
        adminCharge: adminChargeAmount,
        total_amount: net_amount,
      };
    });

    res.json(result);
  } catch (err) {
    console.error("Withdraw Fetch Error:", err);
    res.status(500).json({ error: "Server Error" });
  }
};
/// ✅ APPROVE / REJECT (FIXED)
exports.updateWithdrawStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const id = req.params.id;

    // 🔍 GET REQUEST
    const [rows] = await db.query(
      "SELECT * FROM withdraw_requests WHERE id = ?",
      [id]
    );

    const request = rows[0];

    if (!request) {
      return res.status(404).json({ message: "Request not found ❌" });
    }

    // ❌ ALREADY APPROVED BLOCK
    if (request.status === "approved") {
      return res.status(400).json({ message: "Already approved ❌" });
    }

    // 🔥 APPROVE → DEDUCT WALLET
    if (status === "approved") {
      await db.query(
        "UPDATE earning_wallet SET ear_wallet = ear_wallet - ? WHERE user_id = ?",
        [request.amount, request.user_id]
      );
    }

    // ✅ UPDATE STATUS (MAIN LINE 🔥)
    await db.query(
      "UPDATE withdraw_requests SET status = ? WHERE id = ?",
      [status, id]
    );

    res.json({ message: "Status Updated ✅" });

  } catch (err) {
    console.error("Update Withdraw Error:", err);
    res.status(500).json({ error: "Server Error" });
  }
};
exports.getWithdrawByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.query(`
      SELECT 
        w.*,
        u.ref_id,
        u.username
      FROM withdraw_requests w
      JOIN users u ON u.id = w.user_id
      WHERE w.user_id = ?
      ORDER BY w.created_at DESC
    `, [userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};