const db = require("../config/db");

// ✅ GET ALL
exports.getAddresses = async (req, res) => {
  const userId = req.params.userId;

  const [rows] = await db.query(
    "SELECT * FROM user_addresses WHERE user_id = ?",
    [userId]
  );

  res.json(rows);
};

// ✅ ADD
exports.addAddress = async (req, res) => {
  const userId = req.params.userId;
  const { full_name, phone, address_line, city, state, pincode } = req.body;

  await db.query(
    `INSERT INTO user_addresses 
    (user_id, full_name, phone, address_line, city, state, pincode)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, full_name, phone, address_line, city, state, pincode]
  );

  res.json({ message: "Address Added ✅" });
};

// ✅ SET DEFAULT
exports.setDefaultAddress = async (req, res) => {
  const addressId = req.params.id;

  // find user_id
  const [[address]] = await db.query(
    "SELECT user_id FROM user_addresses WHERE id = ?",
    [addressId]
  );

  // reset old default
  await db.query(
    "UPDATE user_addresses SET is_default = FALSE WHERE user_id = ?",
    [address.user_id]
  );

  // set new default
  await db.query(
    "UPDATE user_addresses SET is_default = TRUE WHERE id = ?",
    [addressId]
  );

  res.json({ message: "Default Updated ✅" });
};