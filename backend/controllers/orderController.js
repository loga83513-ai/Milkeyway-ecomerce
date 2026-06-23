const db = require("../config/db");
const { distributePurchasePV } = require("./pvController");
const {
  generatePurchasePairs,
  generateActivationPairs,
} = require("./pairController");
const { updateActiveCounts,updateActiveTotal  } = require("../utils/treeHelper");

// ============================================
// ✅ 1. SELLER ORDERS
// ============================================
exports.getSellerOrders = async (req, res) => {
  const { seller_id } = req.params;

  // ✅ AFTER ORDER SUCCESS
  try {
    const [rows] = await db.query(
      `
  SELECT 
    o.id,
    u.name AS customer,
    p.product_name AS product,
    oi.quantity,
    oi.price AS amount,
    o.order_status AS status,
    o.created_at AS date
  FROM orders o
  JOIN order_items oi ON o.id = oi.order_id
  JOIN products p ON oi.product_id = p.id
  JOIN users u ON o.user_id = u.id
  WHERE p.seller_id = ?
  ORDER BY o.id DESC
`,
      [seller_id],
    );

    res.json(rows);
     } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Seller orders fetch failed" });
  }
};
    // ✅ order confirm ஆன user fetch
    // const db = require("../config/db");
    // const { distributePurchasePV } = require("./pvController");
    // const { generatePurchasePairs, generateActivationPairs } = require("./pairController");
    // const { updateActiveCounts } = require("../utils/treeHelper");

    // ============================================
    // ✅ 1. SELLER ORDERS
    // ============================================
    // exports.getSellerOrders = async (req, res) => {
    //   const { seller_id } = req.params;

    // // ✅ AFTER ORDER SUCCESS
    //   try {
    //   const [rows] = await db.query(`
    //   SELECT
    //     o.id,
    //     u.name AS customer,
    //     p.product_name AS product,
    //     oi.quantity,
    //     oi.price AS amount,
    //     o.order_status AS status,
    //     o.created_at AS date
    //   FROM orders o
    //   JOIN order_items oi ON o.id = oi.order_id
    //   JOIN products p ON oi.product_id = p.id
    //   JOIN users u ON o.user_id = u.id
    //   WHERE p.seller_id = ?
    //   ORDER BY o.id DESC
    // `, [seller_id]);

    //     res.json(rows);
    //     // ✅ order confirm ஆன user fetch
    // const [userRows] = await db.query(
    //   "SELECT placement_id, position FROM users WHERE id = ?",
    //   [userId]
    // );

    // if (userRows.length > 0) {
    //   const parentRef = userRows[0].placement_id; // ✅ MUST
    //   const position = userRows[0].position;      // ✅ MUST

    //   console.log("🔥 ACTIVE UPDATE START:", parentRef, position);

    //   if (parentRef && position) {
    //     await updateActiveCounts(parentRef, position);
    //   }
    // }
    //   } catch (err) {
    //     console.error(err);
    //     res.status(500).json({ error: "Seller orders fetch failed" });
    //   }
    // };

    // ============================================
    // ✅ 2. ADMIN ORDERS
    // ============================================
    exports.getAdminOrders = async (req, res) => {
      try {
        const [rows] = await db.query(`
      SELECT 
        o.id AS order_id,
        u.name AS customer_name,
        s.name AS seller_name,
        p.product_name,
        oi.price,
        pay.payment_method,
        pay.payment_status,
        pay.transaction_id,   -- 🔥 THIS WAS MISSING
        o.created_at,
        o.order_status
      FROM order_items oi
      JOIN orders o ON oi.order_id = o.id
      JOIN payments pay ON o.payment_id = pay.id   -- 🔥 JOIN ADDED
      JOIN products p ON oi.product_id = p.id
      JOIN sellers s ON p.seller_id = s.id
      JOIN users u ON o.user_id = u.id
      ORDER BY o.id DESC
    `);

        res.json(rows);
      } catch (err) {
        res.status(500).json({ error: "Admin orders fetch failed" });
      }
    };
    // ============================================
    // ✅ 3. USER ORDERS (MY ORDERS)
    // ============================================
    exports.getUserOrders = async (req, res) => {
      const { user_id } = req.params;

      try {
        const [rows] = await db.query(
          `
      SELECT 
        o.id AS order_id,
        p.product_name,
        oi.quantity,
        oi.price,
        o.created_at,
        o.order_status
        
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ?
      ORDER BY o.id DESC
    `,
          [user_id],
        );

        res.json(rows);
      } catch (err) {
        res.status(500).json({ error: "User orders fetch failed" });
      }
    };
    const updatePVByIntro = async (buyerId, pv) => {
      try {
        let currentUserId = buyerId;

        while (currentUserId) {
          // 1. get user
          const [rows] = await db.query(
            "SELECT id, intro_id, position FROM users WHERE id = ?",
            [currentUserId],
          );

          if (rows.length === 0) break;

          const user = rows[0];

          const parentId = user.intro_id;
          const position = (user.position || "").toUpperCase();

          if (!parentId) break;

          console.log("🔥 Parent:", parentId, "Position:", position, "PV:", pv);

          // 2. update parent PV
          if (position === "L") {
            await db.query(
              `
          INSERT INTO purchase_pv_count (user_id, PL, TLP)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            PL = PL + VALUES(PL),
            TLP = TLP + VALUES(TLP)
        `,
              [parentId, pv, pv],
            );
          } else {
            await db.query(
              `
          INSERT INTO purchase_pv_count (user_id, PR, TRP)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            PR = PR + VALUES(PR),
            TRP = TRP + VALUES(TRP)
        `,
              [parentId, pv, pv],
            );
          }

          // 3. move up (parent becomes next user)
          currentUserId = parentId;
          console.log("🔥 BUYER:", buyerId);
          console.log("🔥 CURRENT USER:", currentUserId);
          console.log("🔥 PARENT:", parentId);
          console.log("🔥 POSITION:", position);
          console.log("🔥 PV:", pv);
        }
      } catch (err) {
        console.error("❌ PV UPDATE ERROR:", err);
      }
    };
    // ============================================
    // ✅ 4. UPDATE STATUS
    // ============================================
    exports.updateOrderStatus = async (req, res) => {
      const { order_id } = req.params;
      const { status } = req.body;

      try {
        // ✅ GET OLD STATUS FIRST (before updating)
        const [oldOrderRows] = await db.query(
          "SELECT user_id, order_status FROM orders WHERE id = ?",
          [order_id]
        );

        if (!oldOrderRows.length) {
          return res.status(404).json({ error: "Order not found" });
        }

        const oldStatus = oldOrderRows[0].order_status;
        const userId = oldOrderRows[0].user_id;

        // ✅ NOW UPDATE STATUS
        await db.query("UPDATE orders SET order_status = ? WHERE id = ?", [
          status,
          order_id,
        ]);

        // 🔥 EXISTING LOGIC (UNCHANGED)
        if (status === "delivered") {
          const [userRows] = await db.query(
            "SELECT placement_id, position FROM users WHERE id = ?",
            [userId],
          );

          if (userRows.length > 0) {
            const parentRef = userRows[0].placement_id;
            const position = userRows[0].position;

            console.log("🔥 ACTIVE TRIGGER:", parentRef, position);

            if (parentRef && position) {
              await updateActiveCounts(parentRef, position);
            }
          }
        }

        // ============================================
        // 🔥 NEW PV DISTRIBUTION (ADD THIS ONLY)
        // ============================================
        if (status === "confirmed" && oldStatus !== "confirmed") {
          console.log("✅ Processing confirmed order - count will increment");

  // 🔥 activation check
  const [activationRows] = await db.query(`
    SELECT COUNT(*) AS count
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
    WHERE oi.order_id = ? AND p.category_id = 7
  `, [order_id]);

  const isActivated = activationRows[0].count > 0;

  // ✅ COUNT UPDATE
  if (isActivated) {
    await db.query(`
      UPDATE users 
      SET 
        active_orders = active_orders + 1,
        ord_count = ord_count + 1
      WHERE id = ?
    `, [userId]);

    console.log("✅ ACTIVE ORDER COUNT UPDATED");

    // activate user
    await db.query(
      "UPDATE users SET status = 'active' WHERE id = ? AND status != 'active'",
      [userId]
    );

  } else {
    await db.query(`
      UPDATE users 
      SET 
        purchase_orders = purchase_orders + 1,
        ord_count = ord_count + 1
      WHERE id = ?
    `, [userId]);

    console.log("✅ PURCHASE ORDER COUNT UPDATED");
  }

  // 🔥 TREE UPDATE (only activation)
  if (isActivated) {
    const [userRows] = await db.query(
      "SELECT placement_id, position FROM users WHERE id = ?",
      [userId]
    );

    if (userRows.length > 0) {
      const parentRef = userRows[0].placement_id;
      const position = userRows[0].position;

      if (parentRef && position) {
        await updateActiveCounts(parentRef, position);
      }
    }
  }

  // 🔥 PV DISTRIBUTION
  const [pvRows] = await db.query(`
    SELECT SUM(p.pv * oi.quantity) AS totalPV
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
    WHERE oi.order_id = ?
  `, [order_id]);

  const totalPV = Number(pvRows[0]?.totalPV || 0);

  if (totalPV > 0) {
    await updatePVByIntro(userId, totalPV);
  }
}
        // ============================================

        res.json({ success: true });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Status update failed" });
      }
    };
    // const { distributePurchasePV } = require("./pvController");

    // ============================================
    // ✅ CREATE ORDER
    // ============================================

    exports.createOrder = async (req, res) => {
      const {
        user_id,
        address_id,
        payment_method,
        total_amount,
        items,
        transaction_id,
      } = req.body;
      const connection = await db.getConnection();

      try {
        await connection.beginTransaction();

        // 🧾 CREATE ORDER
        const [orderResult] = await connection.query(
          `INSERT INTO orders (user_id, address_id, total_amount, payment_method)
       VALUES (?, ?, ?, ?)`,
          [user_id, address_id, total_amount, payment_method],
        );
        const orderId = orderResult.insertId;
        // ✅ ADD HERE

        

        // 🟢 CHANGE 1 — WALLET DEDUCT FIRST (before payment insert)
        if (payment_method.toLowerCase() === "wallet") {
          const [walletRows] = await connection.query(
            `SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?`,
            [user_id],
          );

          if (!walletRows.length) throw new Error("Wallet not found ❌");

          if (walletRows[0].pur_wallet < total_amount)
            throw new Error("Insufficient wallet balance ❌");

          await connection.query(
            `UPDATE purchase_wallet
         SET pur_wallet = pur_wallet - ?
         WHERE user_id = ?`,
            [total_amount, user_id],
          );
        }

        // 💳 PAYMENT STATUS LOGIC (unchanged logic)
        let paymentStatus = "pending";
        if (payment_method.toLowerCase() === "wallet") {
          paymentStatus = "completed";
        }

        // 🟢 CHANGE 2 — FIX TRANSACTION ID SAVE
        const [paymentResult] = await connection.query(
          `INSERT INTO payments 
       (order_id, payment_method, payment_status, amount, transaction_id)
       VALUES (?, ?, ?, ?, ?)`,
          [
            orderId,
            payment_method,
            paymentStatus,
            total_amount,
            transaction_id || null, // ⭐ FIX
          ],
        );

        // 📦 ORDER STATUS AUTO SET (unchanged)
        const orderStatus =
          payment_method.toLowerCase() === "upi"
            ? "pending_payment"
            : "confirmed";
        await connection.query(
          `UPDATE orders SET payment_id = ?, order_status = ? WHERE id = ?`,
          [paymentResult.insertId, orderStatus, orderId],
        );
  
        // 🔥 CHECK FOR ACTIVATION PRODUCTS
        const [activationCheckRows] = await connection.query(`
          SELECT COUNT(*) AS count
          FROM (
            SELECT 1 FROM (SELECT ? AS pid) AS temp
            WHERE ? = 7
          ) AS subq
        `, items.map(i => [i.product_id, i.product_id]).flat());

        let isActivated = false;
        console.log("🔥 BEFORE PV LOOP");
        // 📦 INSERT ITEMS
        for (let item of items) {
          console.log("🔥 ITEM LOOP START:", item.product_id, item.quantity);
          
          // 🔥 CHECK IF THIS IS AN ACTIVATION PRODUCT
          const [prodCheck] = await connection.query(
            "SELECT category_id FROM products WHERE id = ?",
            [item.product_id]
          );
          if (prodCheck.length && prodCheck[0].category_id === 7) {
            isActivated = true;
          }
          
          await connection.query(
            `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES (?, ?, ?, ?)`,
            [orderId, item.product_id, item.quantity, item.price],
          );
        }
        console.log("🔥 BEFORE PV LOOP");
        // 🔥 PV DISTRIBUTION (unchanged)
        console.log("🔥 BEFORE PV LOOP");

        for (let item of items) {
          console.log("🔥 ITEM START:", item.product_id, item.quantity);

          const [productRows] = await connection.query(
            "SELECT pv, category_id FROM products WHERE id = ?",
            [item.product_id],
          );

          console.log("🔥 PRODUCT ROWS:", productRows);

          if (!productRows.length) {
            console.log("❌ Product not found:", item.product_id);
            continue;
          }

          const pvValue = productRows[0].pv || 0;
          const pv = pvValue * item.quantity;
          const category_id = productRows[0].category_id;

          console.log("🔥 FINAL PV:", pv, "CATEGORY:", category_id);
          console.log("🔥 CALLING distributePV NOW");

          await distributePV(connection, user_id, pv, category_id);

          console.log("🔥 PV DONE FOR ITEM");
        }

        console.log("🔥 PV LOOP COMPLETED");
        
        // ✅ COUNT UPDATE (ACTIVE/PURCHASE + ORDER COUNT)
        if (isActivated) {
          await connection.query(`
            UPDATE users 
            SET 
              active_orders = active_orders + 1,
              ord_count = ord_count + 1
            WHERE id = ?
          `, [user_id]);
          console.log("✅ ACTIVE ORDER COUNT UPDATED");
        } else {
          await connection.query(`
            UPDATE users 
            SET 
              purchase_orders = purchase_orders + 1,
              ord_count = ord_count + 1
            WHERE id = ?
          `, [user_id]);
          console.log("✅ PURCHASE ORDER COUNT UPDATED");
        }
        
        // 🔥 ACTIVATION LOGIC
if (isActivated) {
  console.log("🔥 ACTIVATION PRODUCT DETECTED");

  // ✅ activate user (only if not already active)
  await connection.query(
    "UPDATE users SET status = 'active' WHERE id = ? AND status != 'active'",
    [user_id]
  );

  // ✅ get parent details
  const [userRows] = await connection.query(
    "SELECT placement_id, position FROM users WHERE id = ?",
    [user_id]
  );

  if (userRows.length > 0) {
    const parentRef = userRows[0].placement_id;
    const position = userRows[0].position;

    console.log("🔥 CALLING ACTIVE COUNT:", parentRef, position);

    if (parentRef && position) {
      await updateActiveCounts(parentRef, position);
    }
  }
}

        await connection.commit();

        // await generatePurchasePairs();
        // await generateActivationPairs();

        res.json({ success: true, orderId });
      } catch (err) {
        await connection.rollback();
        console.error(err);
        res.status(500).json({ error: err.message });
      } finally {
        connection.release();
      }
    };
    // const { generatePurchasePairs, generateActivationPairs } = require("./pairController");
 

