const express = require("express");
const router = express.Router();
const db = require("../config/db");


const {
  register,
  login,
  sendForgotOTP,
  verifyOTP,
  resetPassword,
  getMyDirect
} = require("../controllers/userController");
const userController = require("../controllers/userController");
// ================= DASHBOARD =================

router.get("/dashboard/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    // 🔥 GET USER REF_ID
    const [userData] = await db.query(
      "SELECT ref_id,tot_count,active_total,ord_count FROM users WHERE id = ?",
      [userId]
    );

    if (!userData.length) {
      return res.status(404).json({ error: "User not found" });
    }

    const refId = userData[0].ref_id;

    // 🔥 DIRECT TOTAL
    const [totalDirect] = await db.query(`
      SELECT COUNT(*) AS total
      FROM users
      WHERE intro_id = ?
    `, [refId]);

    // 🔥 DIRECT ACTIVE
    const [activeDirect] = await db.query(`
      SELECT COUNT(*) AS total
      FROM users
      WHERE intro_id = ? AND status = 'active'
    `, [refId]);

    // 🔥 UNPAID
    const [pendingRows] = await db.query(`
      SELECT SUM(amount) AS total
      FROM withdraw_requests
      WHERE user_id = ? AND status = 'pending'
    `, [userId]);

    // 🔥 PAID
    const [paidRows] = await db.query(`
      SELECT SUM(amount) AS total
      FROM withdraw_requests
      WHERE user_id = ? AND status = 'approved'
    `, [userId]);
    // 🔥 PURCHASE WALLET
const [purchaseWallet] = await db.query(`
  SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?
`, [userId]);

// 🔥 EARNING WALLET
const [earningWallet] = await db.query(`
  SELECT ear_wallet FROM earning_wallet WHERE user_id = ?
`, [userId]);
// 🔥 FUND REQUEST (ONLY APPROVED)
const [fundRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM fund_requests
  WHERE user_id = ? AND status = 'approved'
`, [userId]);
const [fundTransferRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM wallet_transactions
  WHERE from_user_id = ? AND method = 'fund_transfer'
`, [userId]);

console.log("FUND TRANSFER:", fundTransferRows);
const [internalRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM wallet_transactions
  WHERE from_user_id = ? AND method = 'internal_transfer'
`, [userId]);

console.log("INTERNAL TRANSFER:", internalRows);
const [withdrawRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM withdraw_requests
  WHERE user_id = ? AND status = 'approved'
`, [userId]);
const [purchasePairRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM purchase_pair
  WHERE user_id = ?
`, [userId]);
const [activationPairRows] = await db.query(`
  SELECT SUM(amount) AS total
  FROM activation_pair
  WHERE user_id = ?
`, [userId]);

    res.json({
      mydirect_total: Number(totalDirect[0].total || 0),
      mydirect_active: Number(activeDirect[0].total || 0),
        myteam_total: Number(userData[0].tot_count || 0),
  myteam_active: Number(userData[0].active_total || 0),
      unpaidIncome: Number(pendingRows[0].total || 0),
       fundTransfer: Number(fundTransferRows[0]?.total || 0),
       internalTransfer: Number(internalRows[0]?.total || 0),
       fundRequest: Number(fundRows[0].total || 0),
      paidIncome: Number(paidRows[0].total || 0),
      withdraw: Number(withdrawRows[0].total || 0),
       purchaseWallet: Number(purchaseWallet[0]?.pur_wallet || 0),
  repurchaseWallet: Number(earningWallet[0]?.ear_wallet || 0),
  orders: Number(userData[0].ord_count || 0),
  purchasePair: Number(purchasePairRows[0].total || 0),
  activationPair: Number(activationPairRows[0].total || 0),
    });

  } catch (err) {
    console.error("DASHBOARD ERROR:", err); // 👈 THIS IS IMPORTANT
    res.status(500).json({ error: "Server error" });
  }
});

// ================= AUTH =================
router.post("/register", register);
router.post("/login", login);

// ================= FORGOT PASSWORD =================
router.post("/forgot-password", sendForgotOTP);
router.post("/verify-otp", verifyOTP);
router.post("/reset-password", resetPassword);
// ================= TEAM =================
router.get("/my-direct/:ref_id", getMyDirect);

router.get("/my-team-levels/:ref_id", userController.getMyTeamLevels);
router.get("/level-users/:ref_id/:level", userController.getLevelUsers);



// ================= CHECK INTRO =================
router.get("/check-intro/:refId", async (req, res) => {
  try {
    const { refId } = req.params;

    const [user] = await db.query(
      "SELECT username, ref_id, status FROM users WHERE UPPER(ref_id) = UPPER(?)",
      [refId.trim()]
    );

    if (user.length === 0) {
      return res.json({ valid: false });
    }

   return res.json({
  valid: true,
  user: {
    ...user[0],
    status: user[0].status === "active" ? "active" : "inactive"
  }
});

  } catch (err) {
    console.error("CHECK INTRO ERROR:", err);
    res.status(500).json({ valid: false });
  }
});
router.get("/user/:userId/:type", async (req, res) => {
  const { userId, type } = req.params;

  let condition = "";

  if (type === "pending") {
    condition = "order_status IN ('pending_payment','shipped')";
  }
  else if (type === "completed") {
    condition = "order_status = 'delivered'";
  }
  else if (type === "returns") {
    condition = "order_status IN ('return_requested','returned')";
  }

  try {
    const [orders] = await db.query(
      `SELECT * FROM orders 
       WHERE user_id=? AND ${condition}
       ORDER BY id DESC`,
      [userId]
    );

    res.json(orders);
  } catch (err) {
    console.log("ORDER FILTER ERROR", err);
    res.status(500).json(err);
  }
});

// ================= USER COUNT =================
router.get("/count", async (req, res) => {
  try {
    const [result] = await db.query(
      "SELECT COUNT(*) as count FROM users"
    );

    res.json({ count: result[0].count });

  } catch (err) {
    console.error("COUNT ERROR:", err);
    res.status(500).json({ error: "DB error" });
  }
});
// ================= GET USER =================
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        u.id,
        u.username,
        u.email,
        u.phone,
        u.ref_id,
        u.intro_id,
        u.status,
        i.username AS intro_name,
        pp.PL,
        pp.PR,

        ap.AL,
        ap.AR
      FROM users u
      LEFT JOIN users i 
        ON u.intro_id = i.ref_id
        
        LEFT JOIN purchase_pv_count pp 
        ON pp.user_id = u.id

      LEFT JOIN activation_pv_count ap 
        ON ap.user_id = u.id
      WHERE u.id = ?
    `, [req.params.id]);

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = rows[0];

    user.status = user.status === "active" ? "active" : "inactive";

    res.json(user);

  } catch (err) {
    console.error("GET USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});


// ================= UPDATE USER =================
router.put("/:id", async (req, res) => {
  try {
    const { username, email, phone } = req.body;

    await db.query(
      "UPDATE users SET username=?, email=?, phone=? WHERE id=?",
      [username, email, phone, req.params.id]
    );

    res.json({ message: "Updated successfully" });

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ error: "Update failed" });
  }
});
// GET USER ORDERS BASED ON SIDEBAR FILTER
// =======================================

router.get("/user-details/:ref_id", userController.getUserByRefId);
router.get("/activated-users/:ref_id/:level", userController.getActivatedLevelUsers);
router.get("/genealogy-users/:ref_id/:level", userController.getUsersWithBinary);



module.exports = router;