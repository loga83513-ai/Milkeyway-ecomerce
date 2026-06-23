const db = require("../config/db");

// ✅ GET
exports.getUpi = async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await db.query(
      "SELECT * FROM user_upi WHERE user_id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.json({});
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("GET UPI ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ SAVE / UPDATE
exports.saveUpi = async (req, res) => {
  try {
    const userId = req.params.userId;

    // 🔥 ADD payment_method
    const { phone, upi_id, payment_method } = req.body;

    const qr_image = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : null;

    const [existing] = await db.query(
      "SELECT * FROM user_upi WHERE user_id = ?",
      [userId]
    );

    if (existing.length > 0) {
      // ✅ UPDATE
      await db.query(
        `UPDATE user_upi 
         SET phone=?, upi_id=?, payment_method=?, 
             qr_image = COALESCE(?, qr_image)
         WHERE user_id=?`,
        [
          phone,
          upi_id,
          payment_method,
          qr_image,
          userId
        ]
      );

      return res.json({ message: "Updated ✅" });

    } else {
      // ✅ INSERT
      await db.query(
        `INSERT INTO user_upi 
         (user_id, phone, upi_id, payment_method, qr_image)
         VALUES (?, ?, ?, ?, ?)`,
        [
          userId,
          phone,
          upi_id,
          payment_method,
          qr_image
        ]
      );

      return res.json({ message: "Created ✅" });
    }

  } catch (err) {
    console.error("SAVE UPI ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};