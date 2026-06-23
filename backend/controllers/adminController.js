const db = require("../config/db");
const { distributePV } = require("./pvController"); // 🔥 ADD TOP
const { updateActiveCounts,updateActiveTotal  } = require("../utils/treeHelper");




// ✅ GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query(`
     SELECT 
  u.id,
  u.username AS name,
  u.email,
  u.phone,
  u.created_at,
  u.status,
  u.position,
  u.ord_count AS orders,
  u.ref_id AS referral_id,
  u.org_password,  -- ✅ user referral id

  i.username AS introducer_name,  -- ✅ introducer name
  i.ref_id AS introducer_referral_id, -- ✅ introducer ref id

  u.tot_count,        -- ✅ ADD
  u.active_total,
  u.position

FROM users u

LEFT JOIN users i 
  ON u.intro_id = i.ref_id   -- 🔥 CORRECT JOIN (STRING MATCH)

GROUP BY u.id
ORDER BY u.id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error("❌ ADMIN USERS ERROR:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};
exports.updateHit = async (req, res) => {
  try {
    const { hit, purchase_hit, tds_percent, admin_charge } = req.body;

    // ❗ validation (optional but recommended)
    if (purchase_hit === undefined) {
      return res.status(400).json({ error: "purchase_hit is required" });
    }

    await db.query(
      `UPDATE settings 
       SET hit_value = ?, 
           purchase_hit = ?, 
           tds_percent = ?, 
           admin_charge = ?
       WHERE id = 1`,
      [hit, purchase_hit, tds_percent, admin_charge],
    );

    res.json({ message: "Settings updated successfully ✅" });
  } catch (err) {
    console.error("❌ UPDATE HIT ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};
// ✅ GET HIT VALUE
exports.getHit = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT hit_value, purchase_hit, tds_percent, admin_charge FROM settings WHERE id = 1",
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ UPDATE CEILING LIMIT
exports.updateCeilingLimit = async (req, res) => {
  try {
    const { ceiling_limit } = req.body;

    await db.query("UPDATE settings SET ceiling_limit = ? WHERE id = 1", [
      ceiling_limit,
    ]);

    res.json({ message: "Ceiling Limit updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ GET CEILING LIMIT
exports.getCeilingLimit = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT ceiling_limit FROM settings WHERE id = 1",
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ UPDATE PAIR RATE
exports.updatePairRate = async (req, res) => {
  try {
    const { pair_rate } = req.body;

    await db.query("UPDATE settings SET pair_rate = ? WHERE id = 1", [
      pair_rate,
    ]);

    res.json({ message: "Pair Rate updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
exports.getSettings = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT tds_percent, admin_charge FROM settings WHERE id = 1",
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
};
// ✅ GET PAIR RATE
exports.getPairRate = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT pair_rate FROM settings WHERE id = 1",
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
//pairs
// 🔥 ACTIVATION PAIR
exports.getActivationPair = async (req, res) => {
  try {
    const [data] = await db.query(`
      SELECT 
        a.id,
        a.user_id,
        u.username,
        a.AL,
        a.AR,
        a.pairs,
        a.eligible_pair,
        a.amount,
        a.created_at
      FROM activation_pair a
      LEFT JOIN users u ON u.id = a.user_id
      ORDER BY a.id DESC
    `);

    res.json(data);
  } catch (err) {
    console.error("ACTIVATION PAIR ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// 🔥 PURCHASE PAIR
exports.getPurchasePair = async (req, res) => {
  try {
    const [data] = await db.query(`
      SELECT 
        p.id,
        p.user_id,
        u.username,
        p.PL,
        p.PR,
        p.pairs,
        p.eligible_pair,
        p.amount,
        p.created_at
      FROM purchase_pair p
      LEFT JOIN users u ON u.id = p.user_id
      ORDER BY p.id DESC
    `);

    res.json(data);
  } catch (err) {
    console.error("PURCHASE PAIR ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ BLOCK / UNBLOCK USER
exports.updateUserStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await db.query(
      "UPDATE users SET status = ? WHERE id = ?",
      [status, id]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Status update failed" });
  }
};
// ✅ GET PURCHASE HIT
exports.getPurchaseHit = (req, res) => {
  db.query("SELECT purchase_hit FROM settings WHERE id = 1", (err, result) => {
    if (err) return res.status(500).json({ error: "DB Error" });

    res.json(result[0]);
  });
};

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
// ✅ DASHBOARD DATA
exports.getDashboardData = async (req, res) => {
  try {
    // 🔢 TOTAL USERS
    const [users] = await db.query("SELECT COUNT(*) AS total FROM users");

    // 🛒 TOTAL ORDERS
    const [orders] = await db.query("SELECT COUNT(*) AS total FROM orders");

    // 💰 TOTAL REVENUE
    const [revenue] = await db.query(
      "SELECT SUM(total_amount) AS total FROM orders",
    );

    // 🧑‍💼 TOTAL SELLERS (if you have sellers table)
    let sellersCount = 0;
    try {
      const [sellers] = await db.query("SELECT COUNT(*) AS total FROM sellers");
      sellersCount = sellers[0].total;
    } catch {
      sellersCount = 0; // if no sellers table
    }

    // 📦 RECENT ORDERS
    const [recentOrders] = await db.query(`
  SELECT 
    o.id,
    u.username AS customer,
    o.total_amount AS amount,   -- ✅ comma added
    o.order_status AS status
  FROM orders o
  LEFT JOIN users u ON o.user_id = u.id
  ORDER BY o.id DESC
  LIMIT 5
`);

    // 🏪 RECENT USERS (instead of sellers since no sellers table)
    const [recentUsers] = await db.query(`
      SELECT username AS name, email, created_at
      FROM users
      ORDER BY id DESC
      LIMIT 5
    `);

    res.json({
      totalUsers: users[0].total,
      totalOrders: orders[0].total,
      totalRevenue: revenue[0].total || 0,
      totalSellers: sellersCount,
      recentOrders,
      recentUsers,
    });
  } catch (err) {
    console.error("❌ DASHBOARD ERROR:", err);
    res.status(500).json({ error: "Dashboard fetch failed" });
  }
};
exports.approveUpiPayment = async (req, res) => {
  const { order_id } = req.params;
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    console.log("APPROVE HIT:", order_id);

    // ✅ GLOBAL DECLARE (🔥 VERY IMPORTANT)
    let isActivated = false;
    let userId = null;

    // ✅ 1. UPDATE PAYMENT
    await connection.query(
      `UPDATE payments 
       SET payment_status = 'completed' 
       WHERE order_id = ? AND payment_method = 'UPI'`,
      [order_id]
    );

    // ✅ 2. UPDATE ORDER
    await connection.query(
      `UPDATE orders 
       SET order_status = 'confirmed' 
       WHERE id = ?`,
      [order_id]
    );

    // ✅ 3. GET USER
    const [orderRows] = await connection.query(
      "SELECT user_id FROM orders WHERE id = ?",
      [order_id]
    );

    if (orderRows.length > 0) {
      userId = orderRows[0].user_id;

      // ✅ 4. GET ITEMS
      const [items] = await connection.query(`
        SELECT oi.quantity, p.pv, p.category_id
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `, [order_id]);

      // ✅ 5. LOOP
      for (const item of items) {
        const pv = (item.pv || 0) * item.quantity;

        console.log("🔥 UPI PV ADD:", pv);

        if (item.category_id == 7) {
          isActivated = true;
        }

        await distributePV(connection, userId, pv, item.category_id);
      }

      // ✅ COUNT UPDATE (ACTIVE/PURCHASE + ORDER COUNT)
      if (isActivated) {
        await connection.query(`
          UPDATE users 
          SET 
            active_orders = active_orders + 1,
            ord_count = ord_count + 1
          WHERE id = ?
        `, [userId]);
        console.log("✅ ACTIVE ORDER COUNT UPDATED");
      } else {
        await connection.query(`
          UPDATE users 
          SET 
            purchase_orders = purchase_orders + 1,
            ord_count = ord_count + 1
          WHERE id = ?
        `, [userId]);
        console.log("✅ PURCHASE ORDER COUNT UPDATED");
      }
    }

    // ✅ COMMIT FIRST
    await connection.commit();

    console.log("✅ UPI PV ADDED SUCCESS");

    // 🔥 AFTER COMMIT (SAFE ZONE)
    if (isActivated && userId) {
      console.log("🔥 UPI ACTIVATION TRIGGERED");

      await db.query(
        "UPDATE users SET status = 'active' WHERE id = ? AND status != 'active'",
        [userId]
      );

      const [userRows] = await db.query(
        "SELECT placement_id, position FROM users WHERE id = ?",
        [userId]
      );

      if (userRows.length > 0) {
        const parentRef = userRows[0].placement_id;
        const position = userRows[0].position;

        console.log("🔥 CALLING ACTIVE COUNT:", parentRef, position);

        if (parentRef && position) {
          await updateActiveCounts(parentRef, position);
          await updateActiveTotal(parentRef, position); 
        }
      }
    }

    res.json({ success: true });

  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: "Failed" });
  } finally {
    connection.release();
  }
};// ✅ ADMIN LOGIN AS USER (IMPERSONATION)
exports.loginAsUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query(
      "SELECT id, username, email, phone, ref_id FROM users WHERE id = ?",
      [userId],
    );

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = rows[0];

    // 🔥 Direct return (no JWT needed for now)
    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("❌ IMPERSONATION ERROR:", err);
    res.status(500).json({ error: "Failed to login as user" });
  }
};

