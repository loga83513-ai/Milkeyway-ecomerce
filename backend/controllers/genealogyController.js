const db = require("../config/db");

// ✅ DIRECT USERS (intro_id logic)
exports.getDirectUsers = async (req, res) => {
  try {
    const userId = req.params.userId;

    // 🔥 first get current user ref_id
    const [user] = await db.query(
      "SELECT ref_id FROM users WHERE id = ?",
      [userId]
    );

    if (user.length === 0) {
      return res.json([]);
    }

    const refId = user[0].ref_id;

    // 🔥 find users referred by this user
    const [rows] = await db.query(
      `SELECT 
        id,
        username,
        position,
        left_count,
        right_count,
        created_at
       FROM users
       WHERE intro_id = ?`,
      [refId]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ✅ SINGLE USER DETAILS
exports.getUserDetails = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(
      `SELECT 
        id,
        username,
        position,
        left_count,
        right_count,
        created_at
      FROM users
      WHERE id = ?`,
      [userId]
    );

    if (rows.length === 0) {
      return res.json({});
    }

    res.json(rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};