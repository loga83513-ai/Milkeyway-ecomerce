const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ SAVE ADDRESS (FIXED)
router.post("/add", async (req, res) => {
  try {
    const {
      user_id,
      name,
      phone,
      pincode,
      address,
      city,
      state,
      landmark,
      addressType
    } = req.body;

    const sql = `
      INSERT INTO users_addresses 
      (user_id, full_name, phone, pincode, address_line1, address_line2, city, state, address_type)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
      user_id,
      name,
      phone,
      pincode,
      address,
      landmark,
      city,
      state,
      addressType
    ]);

    res.json({ success: true, address_id: result.insertId });

  } catch (err) {
    console.error("❌ ADDRESS SAVE ERROR:", err);
    res.status(500).json({ error: "Failed to save address" });
  }
});

// ✅ GET ADDRESSES (FIXED)
router.get("/:userId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM users_addresses WHERE user_id = ?",
      [req.params.userId]
    );

    res.json(rows);

  } catch (err) {
    console.error("❌ FETCH ADDRESS ERROR:", err);
    res.status(500).json({ error: "Failed to fetch addresses" });
  }
});
const {
  getAddresses,
  addAddress,
  setDefaultAddress
} = require("../controllers/addressController");

// GET all
router.get("/:userId", getAddresses);

// ADD
router.post("/:userId", addAddress);

// SET DEFAULT
router.put("/default/:id", setDefaultAddress);

module.exports = router;