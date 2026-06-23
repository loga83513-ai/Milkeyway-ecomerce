const db = require("../config/db");

// ✅ SETTINGS
const getSettings = async () => {
  const [[settings]] = await db.query(
    "SELECT ceiling_limit, pair_rate, act_pair_rate FROM settings LIMIT 1",
  );

  return {
    CEILING: Number(settings?.ceiling_limit || 0),
    PAIR_RATE: Number(settings?.pair_rate || 0),
    ACT_PAIR_RATE: Number(settings?.act_pair_rate || 0),
  };
};

exports.generatePurchasePairs = async () => {
  try {
    console.log("🔥 PURCHASE PAIR START");

    const { CEILING, PAIR_RATE } = await getSettings();

    const [users] = await db.query(`
      SELECT p.user_id, p.PL, p.PR, u.status
      FROM purchase_pv_count p
      LEFT JOIN users u ON u.id = p.user_id
      ORDER BY p.user_id ASC
    `);

    for (let user of users) {
      const userId = user.user_id;

      // ⭐ ONLY ACTIVE USERS
      if (user.status !== "active") continue;

      const MIN_PV = 500;

      let PL = Number(user.PL || 0);
      let PR = Number(user.PR || 0);

      if (user.status !== "active") continue;

      // ✅ FIXED CONDITION
      if (PL < MIN_PV || PR < MIN_PV) continue;

      // pair
      const pairs = Math.min(PL, PR);
      if (pairs < 1) continue;

      // ceiling
      const eligible_pair = CEILING > 0 ? Math.min(pairs, CEILING) : pairs;

      // amount
      const amount = eligible_pair * PAIR_RATE;

      // safe deduction
      const newAL = Math.max(PL - eligible_pair, 0);
      const newAR = Math.max(PR - eligible_pair, 0);

      // ⭐ UPDATE PV COUNT
      await db.query(`
UPDATE purchase_pv_count
SET PL = PL - ?, PR = PR - ?
WHERE user_id = ?
`, [pairs, pairs, userId]);

      // ⭐ INSERT HISTORY
      await db.query(
        `
        INSERT INTO purchase_pair
        (user_id, PL, PR, pairs, eligible_pair, amount, created_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW())
      `,
        [userId, PL, PR, pairs, eligible_pair, amount],
      );

      // ⭐ USER PV UPDATE
      await db.query(
        `
        UPDATE users
        SET purchase_pv = COALESCE(purchase_pv,0) + ?,
            total_pv = COALESCE(total_pv,0) + ?
        WHERE id = ?
      `,
        [pairs, pairs, userId],
      );

      // ⭐ WALLET UPDATE
      if (amount > 0) {
        await db.query(
          `
          INSERT INTO earning_wallet (user_id, ear_wallet, tot_wallet)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            ear_wallet = ear_wallet + VALUES(ear_wallet),
            tot_wallet = tot_wallet + VALUES(tot_wallet)
        `,
          [userId, amount, amount],
        );
      }
    }

    console.log("✅ PURCHASE PAIR DONE");
  } catch (err) {
    console.error("❌ PURCHASE PAIR ERROR:", err);
  }
};

// ✅ FETCH PURCHASE PAIRS
exports.getPurchasePairs = async (req, res) => {
  try {
    const userId = req.params.userId;   // ✅ THIS IS CORRECT

    const [rows] = await db.query(
      "SELECT * FROM purchase_pair WHERE user_id = ? ORDER BY id DESC",
      [userId]
    );


    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch purchase pairs" });
  }
};

// ============================================
// ✅ ACTIVATION PAIR
// ============================================
exports.generateActivationPairs = async () => {
  try {
    console.log("🔥 ACTIVATION PAIR START");

    const { CEILING, ACT_PAIR_RATE } = await getSettings();

    const [users] = await db.query(`
      SELECT a.user_id, a.AL, a.AR, u.status
      FROM activation_pv_count a
      JOIN users u ON u.id = a.user_id
      ORDER BY a.user_id ASC
    `);

    for (let user of users) {
      const userId = user.user_id;
      console.log(
  "USER:",
  user.user_id,
  "STATUS:",
  user.status,
  "AL:",
  user.AL,
  "AR:",
  user.AR
);

      // ⭐ ONLY ACTIVE USERS
      if (user.status !== "active") continue;
      const MIN_PV = 500;

      let AL = Number(user.AL || 0);
      let AR = Number(user.AR || 0);

      if (user.status !== "active") continue;

      // ✅ FIXED CONDITION
      if (AL < MIN_PV || AR < MIN_PV) continue;

      // pair
      const pairs = Math.min(AL, AR);
      if (pairs < 1) continue;

      // ceiling
      const eligible_pair = CEILING > 0 ? Math.min(pairs, CEILING) : pairs;

      // amount
      const amount = eligible_pair * ACT_PAIR_RATE;

      // safe deduction
      const newAL = Math.max(AL - eligible_pair, 0);
      const newAR = Math.max(AR - eligible_pair, 0);

      // ⭐ UPDATE PV COUNT TABLE
     await db.query(`
UPDATE activation_pv_count
SET AL = AL - ?, AR = AR - ?
WHERE user_id = ?
`, [pairs, pairs, userId]);

      // ⭐ INSERT PAIR HISTORY
      await db.query(
        `
        INSERT INTO activation_pair
        (user_id, AL, AR, pairs, eligible_pair, amount, created_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW())
      `,
        [userId, AL, AR, pairs, eligible_pair, amount],
      );

      // ⭐ UPDATE USER TABLE PV TRACKING
      await db.query(
        `
        UPDATE users
        SET activation_pv = COALESCE(activation_pv,0) + ?,
            total_pv = COALESCE(total_pv,0) + ?
        WHERE id = ?
      `,
        [pairs, pairs, userId],
      );

      // ⭐ WALLET UPDATE
      if (amount > 0) {
        await db.query(
          `
          INSERT INTO earning_wallet (user_id, ear_wallet, tot_wallet)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            ear_wallet = ear_wallet + VALUES(ear_wallet),
            tot_wallet = tot_wallet + VALUES(tot_wallet)
        `,
          [userId, amount, amount],
        );
      }

      console.log(`✅ USER ${userId} → Activation Pair:${eligible_pair}`);
    }

    console.log("✅ ACTIVATION PAIR DONE");
  } catch (err) {
    console.error("❌ ACTIVATION PAIR ERROR:", err);
  }
};

// ✅ GET ACTIVATION PAIRS (FOR FRONTEND)
exports.getActivationPairs = async (req, res) => {
  try {
   const userId = req.params.userId;   // ⭐ get logged user id

    const [rows] = await db.query(`
      SELECT ap.*, u.username
      FROM activation_pair ap
      LEFT JOIN users u ON ap.user_id = u.id
      WHERE ap.user_id = ?
      ORDER BY ap.id DESC
    `, [userId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch activation pairs" });
  }
};
// ✅ ADMIN ALL PURCHASE PAIRS
exports.getAllPurchasePairs = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT pp.*, u.username, u.ref_id
      FROM purchase_pair pp
      LEFT JOIN users u ON u.id = pp.user_id
      ORDER BY pp.id DESC
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
};


// ✅ ADMIN ALL ACTIVATION PAIRS
exports.getAllActivationPairs = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT ap.*, u.username, u.ref_id
      FROM activation_pair ap
      LEFT JOIN users u ON u.id = ap.user_id
      ORDER BY ap.id DESC
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
};