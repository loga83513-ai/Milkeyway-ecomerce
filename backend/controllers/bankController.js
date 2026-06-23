const db = require("../config/db");

// ✅ GET
exports.getBankDetails = async (req, res) => {
  try {
    const userId = req.params.userId;

    console.log("USER ID:", userId); // 🔥 debug

    const [rows] = await db.query(
      "SELECT * FROM bank_details WHERE user_id = ?",
      [userId]
    );

    console.log("DB RESULT:", rows); // 🔥 debug

    if (rows.length === 0) {
      return res.json({});
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("GET BANK ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};
// ✅ SAVE (WITH IMAGE)
exports.saveBankDetails = async (req, res) => {
  try {
    const userId = req.params.userId;

    const {
      account_no,
      holder_name,
      bank_name,
      branch_name,
      ifsc_code
    } = req.body;

    // 🔥 IMAGE PATH
    const qr_image = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : null;

    const [existing] = await db.query(
      "SELECT * FROM bank_details WHERE user_id = ?",
      [userId]
    );

    if (existing.length > 0) {
      // UPDATE
      await db.query(
        `UPDATE bank_details 
         SET account_no=?, holder_name=?, bank_name=?, branch_name=?, ifsc_code=?, qr_image = COALESCE(?, qr_image)
         WHERE user_id=?`,
        [
          account_no,
          holder_name,
          bank_name,
          branch_name,
          ifsc_code,
          qr_image,
          userId
        ]
      );

      return res.json({ message: "Updated ✅" });

    } else {
      // INSERT
      await db.query(
        `INSERT INTO bank_details 
        (user_id, account_no, holder_name, bank_name, branch_name, ifsc_code, qr_image)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          account_no,
          holder_name,
          bank_name,
          branch_name,
          ifsc_code,
          qr_image
        ]
      );

      return res.json({ message: "Created ✅" });
    }

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};