const express = require("express");
const router = express.Router();
const db = require("../config/db");
const {
  updatePurchaseHit,
  getPurchaseHit,
} = require("../controllers/adminController");

const upload = require("../middleware/upload"); // 🔥 multer add
const {
  getAllUsers,
  updateUserStatus,
} = require("../controllers/adminController");
const { getDashboardData } = require("../controllers/adminController");
const { approveUpiPayment } = require("../controllers/adminController");
const { loginAsUser } = require("../controllers/adminController");
const {
  updateHit,
  getHit,
  updateCeilingLimit,
  getCeilingLimit,
  updatePairRate,
  getPairRate,
} = require("../controllers/adminController");

const {
  getAdminBank,
  saveAdminBank,
} = require("../controllers/adminBankController");
const {
  getActivationPair,
  getPurchasePair,
} = require("../controllers/adminController"); // 🔥 multer add
const { getSettings } = require("../controllers/adminController");

// 🔥 GET BANK
router.get("/bank", getAdminBank);
router.get("/settings", getSettings);

router.post(
  "/bank",
  upload.fields([
    { name: "paytm_qr", maxCount: 1 },
    { name: "gpay_qr", maxCount: 1 },
    { name: "phonepe_qr", maxCount: 1 },
    { name: "qr_image", maxCount: 1 }, // (optional old support)
  ]),
  saveAdminBank,
);

router.get("/prefix", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT ref_prefix FROM settings LIMIT 1"
    )

    res.json({
      prefix: rows.length > 0 ? rows[0].ref_prefix : ""
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({ error: "Server error" })
  }
})
// 🔥 SET PREFIX
router.post("/set-prefix", (req, res) => {
  let { prefix } = req.body;

  // ✅ validation
  if (!prefix || prefix.length > 5) {
    return res.status(400).json({ error: "Max 5 characters" });
  }

  // ✅ uppercase
  prefix = prefix.toUpperCase();

  // ✅ update மட்டும்
  const query = "UPDATE settings SET ref_prefix = ? WHERE id = 1";

  db.query(query, [prefix], (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ error: "Update failed" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Settings row not found" });
    }

    res.json({ message: "Prefix updated successfully" });
  });
});
// ✅ UPDATE PURCHASE HIT
exports.updatePurchaseHit = (req, res) => {
  const { purchase_hit } = req.body;

  if (!purchase_hit) {
    return res.status(400).json({ error: "Enter Purchase HIT" });
  }

  db.query(
    "UPDATE settings SET purchase_hit = ? WHERE id = 1",
    [purchase_hit],
    (err) => {
      if (err) return res.status(500).json({ error: "DB Error" });

      res.json({ message: "Purchase HIT Saved ✅" });
    },
  );
};
// ADMIN LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const [rows] = await db.query(
      "SELECT * FROM admin_login WHERE email = ? AND password = ?",
      [email, password]
    )

    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    return res.json({
      message: "Login success",
      admin: rows[0]
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({ error: "Server error" })
  }
})

// ✅ PURCHASE HIT ROUTES
router.get("/purchase-hit", getPurchaseHit);
router.post("/purchase-hit", updatePurchaseHit);
// ✅ GET PURCHASE HIT
exports.getPurchaseHit = (req, res) => {
  db.query("SELECT purchase_hit FROM settings WHERE id = 1", (err, result) => {
    if (err) return res.status(500).json({ error: "DB Error" });

    res.json(result[0]);
  });
};
// 🔥 GET USERS
router.get("/users", getAllUsers);

// 🔥 BLOCK / UNBLOCK
router.put("/users/:userId/status", updateUserStatus);

// 🔥 DASHBOARD
router.get("/dashboard", getDashboardData);

router.put("/upi-approve/:order_id", approveUpiPayment);
// 🔥 ADMIN LOGIN AS USER
router.get("/login-as-user/:userId", loginAsUser);
// ✅ HIT ROUTES
// 🔥 SETTINGS ROUTES (FINAL)
router.get("/get-hit", getHit);
router.put("/update-hit", updateHit);
router.get("/activation-pair", getActivationPair);
router.get("/purchase-pair", getPurchasePair);

// 🔥 CEILING LIMIT
router.get("/ceiling-limit", getCeilingLimit);
router.post("/ceiling-limit", updateCeilingLimit);

// 🔥 PAIR RATE
router.get("/pair-rate", getPairRate);
router.post("/pair-rate", updatePairRate);

module.exports = router;
