const db = require("../config/db");
const bcrypt = require("bcrypt");
const generateRefId = require("../utils/generateRefid");
const { sendMail, sendOTP, sendPasswordMail } = require("../utils/sendMail");




// 🔥 ONLY THIS IMPORT
const { findPosition, updateCountsAdvanced } = require("../utils/treeHelper");
const storeUplineLevels = require("../utils/levelHelper");
const storeBinaryLevels= require("../utils/binaryHelper");

const createPVRows = async (userId) => {
  await db.query(
    `INSERT IGNORE INTO purchase_pv_count (user_id, PL, PR, TLP, TRP)
     VALUES (?, 0, 0, 0, 0)`,
    [userId]
  );

  await db.query(
    `INSERT IGNORE INTO activation_pv_count (user_id, AL, AR, TAL, TAR)
     VALUES (?, 0, 0, 0, 0)`,
    [userId]
  );
};
const createWalletRows = async (userId) => {
  await db.query(
    `INSERT IGNORE INTO purchase_wallet (user_id, pur_wallet, tot_wallet)
     VALUES (?, 0, 0)`,
    [userId]
  );

  await db.query(
    `INSERT IGNORE INTO earning_wallet (user_id, ear_wallet, tot_wallet)
     VALUES (?, 0, 0)`,
    [userId]
  );
};


// ✅ REGISTER
exports.register = async (req, res) => {

  try {
    const { username, phone, email, password, intro_id, position } = req.body;

    // ✅ EMAIL CHECK
    const [results] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (results.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
   const refId = (await generateRefId(db)).toUpperCase();

    // 🔍 TOTAL USERS
    const [countResult] = await db.query(
      "SELECT COUNT(*) as count FROM users"
    );

    const total = countResult[0].count;

    // =====================================================
    // ✅ TOP USER
    // =====================================================
    if (total === 0) {
      
      // ✅ NEW
const [result] = await db.query(
  `INSERT INTO users 
  (username, email, password,org_password, phone, ref_id, intro_id, placement_id, position)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    username,
    email,
    hashedPassword,
    password,
    phone,
    refId,
    null,   // ✅ intro_id
    null,   // ✅ placement_id
    'T'
  ]
);

const userId = result.insertId; 
await createWalletRows(userId);
await createPVRows(userId);
      

      // 🔥 UNILEVEL STORE
      try {
        await storeUplineLevels(null, refId);
      } catch (e) {
        console.error("UNILEVEL TOP ERROR:", e);
      }

      return res.json({
        message: "Top user created",
        data: {
          username,
          ref_id: refId,
          intro_id: null,
           status: "inactive"   // ⭐ ADD THIS
        }
      });
    }

    // =====================================================
    // ✅ VALIDATION
    // =====================================================
    if (!intro_id || !position) {
      return res.status(400).json({ error: "Intro ID and Position required" });
    }

    if (intro_id.trim() === "") {
      return res.status(400).json({ error: "Intro ID is empty" });
    }

   const cleanIntro = intro_id.trim().toUpperCase();

const [introCheck] = await db.query(
 "SELECT * FROM users WHERE UPPER(ref_id) = ?",
  [cleanIntro]
);

    if (introCheck.length === 0) {
      return res.status(400).json({ error: "Invalid Intro ID" });
    }

    // =====================================================
    // 🔥 TREE POSITION FIND
    // =====================================================
    const parentRef = await findPosition(cleanIntro, position);
    // 🔒 lock அந்த row
  const [lock] = await db.query(
    "SELECT * FROM users WHERE ref_id = ? FOR UPDATE",
    [parentRef]
  );

  const [existing] = await db.query(
    "SELECT id FROM users WHERE placement_id = ? AND position = ?",
    [parentRef, position]
  );

  if (existing.length > 0) {
    throw new Error("Position already filled");
  }

    if (!parentRef) {
      return res.status(500).json({ error: "Tree position error" });
    }
    // =====================================================
    // ✅ INSERT USER
    // =====================================================
    const [result] = await db.query(
  `INSERT INTO users 
(username, email, password,org_password, phone, ref_id, intro_id, placement_id, position, intro_position)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
 [
  username,
  email,
  hashedPassword,
  password,
  phone,
  refId,
  cleanIntro,
  parentRef,
  position,
  position   // 🔥 ADD THIS
]
);

const userId = result.insertId; 
await createWalletRows(userId);
await createPVRows(userId);

// 🔥 ADD THIS
    // =====================================================
    // 🔥 UPDATE COUNTS
    // =====================================================
  await updateCountsAdvanced(cleanIntro, position);
    // =====================================================
    // 🔥 STORE UNILEVEL
    // =====================================================
   await storeUplineLevels(cleanIntro, refId);
  // 🔥 STORE BINARY LEVELS (SAFE)
try {
  await storeBinaryLevels(parentRef, refId);
} catch (err) {
  console.error("BINARY LEVEL ERROR:", err.message);
}
    // =====================================================
    // ✅ SUCCESS RESPONSE
    // =====================================================
    let introName = null;
    
 

try {
  const [introData] = await db.query(
    "SELECT username FROM users WHERE ref_id = ?",
    [cleanIntro]
  );

  if (introData.length > 0) {
    introName = introData[0].username;
  }
} catch (err) {
  console.error("INTRO FETCH ERROR:", err);
}

// ✅ FINAL RESPONSE
return res.json({
  message: "User created",
  data: {
    username,
    password,
    ref_id: refId,
    intro_id: cleanIntro,
    intro_name: introName,
    placement_id: parentRef,
  }
});

  } catch (err) {
    console.error("❌ REGISTER ERROR FULL:", err);
    res.status(500).json({ error: "Server error" });
  }
};
// ✅ LOGIN (FIXED)
exports.login = async (req, res) => {
  
  try {
    const { email, password } = req.body;

    const [results] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (results.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = results[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ error: "Wrong password" });
    }

    res.json({
      message: "Login success",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        ref_id: user.ref_id,
         status: user.status === "active" ? "active" : "inactive"   // ⭐
      }
    });
    // after login success


  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};
    


//otp
const crypto = require("crypto");

exports.sendForgotOTP = async (req, res) => {
  const { email } = req.body;

  const [user] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

  if (!user.length) {
    return res.status(404).json({ message: "Email not found" });
  }

  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  const expiry = new Date(Date.now() + 5 * 60 * 1000);

  await db.query(
    "UPDATE users SET otp = ?, otp_expiry = ? WHERE email = ?",
    [otp, expiry, email]
  );

  await sendOTP(email, otp, user[0].username);

  res.json({ message: "OTP sent to email" });
};

//otp verify
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const [user] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

  if (!user.length) return res.status(404).json({ message: "User not found" });

  if (user[0].otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  if (new Date() > new Date(user[0].otp_expiry)) {
    return res.status(400).json({ message: "OTP expired" });
  }

  res.json({ message: "OTP verified" });
};



//reset password

exports.resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    // 🔍 user fetch
    const [user] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (!user.length) {
      return res.status(404).json({ message: "User not found" });
    }

    const username = user[0].username;

    // 🔐 hash password
    const hashed = await bcrypt.hash(newPassword, 10);

    // 💾 update DB
    await db.query(
      "UPDATE users SET password = ?, otp = NULL, otp_expiry = NULL WHERE email = ?",
      [hashed, email]
    );

    // 📧 send mail (PLAIN PASSWORD ❗)
    await sendPasswordMail(email, username, newPassword);

    res.json({ message: "Password updated and sent to email" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error resetting password" });
  }
};

exports.getMyDirect = async (req, res) => {
  try {
    const userRefId = req.params.ref_id.trim(); 

    const [data] = await db.query(
      `SELECT 
        id,
        username,
        phone,
        ref_id,

        left_count,
        right_count,
        tot_count,

        active_left,
        active_right,
        total,

        created_at 
      FROM users 
      WHERE UPPER(intro_id) = UPPER(?)`,
      [userRefId]
    );

    console.log("RESULT:", data);

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
//MYTEAM

// ✅ LEVEL COUNT + CATEGORY COUNT
exports.getMyTeamLevels = async (req, res) => {
  try {
    const { ref_id } = req.params;

   const [rows] = await db.query(`
SELECT 
  ul.level,
  COUNT(DISTINCT ul.user_ref_id) as total_users,

  COUNT(DISTINCT CASE 
    WHEN act.user_id IS NOT NULL THEN ul.user_ref_id 
  END) as activated_users

FROM user_levels ul

LEFT JOIN users u 
  ON u.ref_id = ul.user_ref_id

/* 🔥 ACTIVATED USERS SUBQUERY */
LEFT JOIN (
    SELECT DISTINCT o.user_id
    FROM orders o
    JOIN order_items oi ON oi.order_id = o.id
    JOIN products p ON p.id = oi.product_id
    WHERE p.category_id = 7
) act 
ON act.user_id = u.id

WHERE ul.parent_ref_id = ?

GROUP BY ul.level
`, [ref_id]);
    // ✅ FORCE 1–10 LEVELS
    const levels = [];

    for (let i = 1; i <= 10; i++) {
      const found = rows.find(r => r.level === i);

      levels.push({
        level: i,
        total_users: found ? found.total_users : 0,
        activated_users: found ? found.activated_users : 0
      });
    }

    res.json({ data: levels });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
exports.getUserByRefId = async (req, res) => {
  try {
    const { ref_id } = req.params;

    const [rows] = await db.query(
      "SELECT username, ref_id FROM users WHERE ref_id = ?",
      [ref_id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// ✅ USERS LIST BY LEVEL
exports.getLevelUsers = async (req, res) => {
  try {
    const { ref_id, level } = req.params;

    const [rows] = await db.query(`
      SELECT 
        u.username,
        u.ref_id,
        u.created_at,
        u.intro_id,
        sponsor.username AS sponsor_name
      FROM user_levels ul
      INNER JOIN users u 
        ON u.ref_id = ul.user_ref_id
      LEFT JOIN users sponsor 
        ON sponsor.ref_id = u.intro_id
      WHERE ul.parent_ref_id = ?
      AND ul.level = ?
    `, [ref_id, level]);

    console.log("LEVEL USERS:", rows);

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
// ✅ ACTIVATED USERS BY LEVEL
exports.getActivatedLevelUsers = async (req, res) => {
  try {
    const { ref_id, level } = req.params;

    const [rows] = await db.query(`
      SELECT 
        u.username,
        u.ref_id,
        u.created_at,
        sponsor.username AS sponsor_name
      FROM user_levels ul
      JOIN users u ON u.ref_id = ul.user_ref_id
      
      /* 🔥 ONLY ACTIVATED USERS */
      JOIN (
          SELECT DISTINCT o.user_id
          FROM orders o
          JOIN order_items oi ON oi.order_id = o.id
          JOIN products p ON p.id = oi.product_id
          WHERE p.category_id = 7
      ) act ON act.user_id = u.id

      LEFT JOIN users sponsor 
        ON sponsor.ref_id = u.intro_id

      WHERE ul.parent_ref_id = ?
      AND ul.level = ?
    `, [ref_id, level]);

    res.json(rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// ✅ GET USER BINARY COUNTS (for genealogy list)
exports.getUsersWithBinary = async (req, res) => {
  try {
    const { ref_id, level } = req.params;

    const [rows] = await db.query(`
    SELECT 
  u.username,
  u.ref_id,
  u.created_at,

  -- 🔥 NORMAL COUNTS
  u.left_count,
  u.right_count,
  u.tot_count,

  -- 🔥 ACTIVE COUNTS
  u.active_left,
  u.active_right,
  u.total,

  sponsor.username AS sponsor_name
      FROM user_levels ul
      JOIN users u ON u.ref_id = ul.user_ref_id
      LEFT JOIN users sponsor ON sponsor.ref_id = u.intro_id
      WHERE ul.parent_ref_id = ?
      AND ul.level = ?
    `, [ref_id, level]);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    const [rows] = await db.query(`
      SELECT 
        u.*,
        i.username AS intro_name
      FROM users u
      LEFT JOIN users i 
        ON u.intro_id = i.ref_id
      WHERE u.id = ?
    `, [userId]);

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("GET USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};