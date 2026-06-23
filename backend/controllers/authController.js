const db = require("../config/db");
const levelHelper = require("../utils/levelHelper");

exports.register = async (req, res) => {
  try {
    const { name, phone, email, password, intro_id } = req.body;

    console.log("🔥 REGISTER HIT");

    // 1️⃣ FIND INTRODUCER
    const [introUser] = await db.query(
      "SELECT * FROM users WHERE ref_id = ?",
      [intro_id]
    );

    if (!introUser.length) {
      return res.json({ message: "Invalid intro ID ❌" });
    }
const realIntroId = introUser.ref_id;
 console.log("👉 REAL INTRO:", realIntroId);
    // 2️⃣ CHECK EMAIL
    const [existingUser] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        error: "Email already registered ❌"
      });
    }

    // 3️⃣ GENERATE REF ID
    const ref_id = "REF" + Math.floor(100000 + Math.random() * 900000);

    // 4️⃣ INSERT USER
    const [insertResult] = await db.query(`
      INSERT INTO users (name, phone, email, password, ref_id, intro_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [name, phone, email, password, ref_id, intro_id]);

    const newUserId = insertResult.insertId;

    console.log("✅ USER CREATED:", newUserId);
    // ==========================================
// 💰 CREATE USER PURCHASE WALLET TABLE
// ==========================================
const walletTable = `purchase_wallet_${newUserId}`;

await db.query(`
  CREATE TABLE IF NOT EXISTS ${walletTable} (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pur_wallet DECIMAL(10,2) DEFAULT 0
  )
`);

await db.query(`
  INSERT INTO ${walletTable} (user_id, pur_wallet)
  VALUES (?, 0)
`, [newUserId]);

console.log("💰 Wallet table created:", walletTable);
     // ✅ STEP 4: level calculation
    await levelHelper(realIntroId, ref_id);

    // res.json({
    //   success: true,
    //   ref_id
    // });
    

    // ==========================================
    // 🔥 5️⃣ CREATE PV TABLE ROWS (IMPORTANT)
    // ==========================================

    // ✅ purchase pv
    await db.query(`
      INSERT IGNORE INTO purchase_pv_count (user_id, PL, PR, TP)
      VALUES (?, 0, 0, 0)
    `, [newUserId]);

    // ✅ activation pv
    await db.query(`
      INSERT IGNORE INTO activation_pv_count (user_id, AL, AR, TA)
      VALUES (?, 0, 0, 0)
    `, [newUserId]);

    console.log("✅ PV ROW CREATED");

    // 6️⃣ RESPONSE
    res.json({
      success: true,
      message: "User registered successfully ✅",
      userId: newUserId,
      ref_id
    });

  } catch (err) {
    console.log("❌ ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};