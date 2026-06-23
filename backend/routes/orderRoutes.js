const express = require("express");
const router = express.Router();
const db = require("../config/db");
// const {
//   generatePurchasePairs,
//   generateActivationPairs,
// } = require("../controllers/pairController");
const { distributePV } = require("../controllers/pvController");
// const { createOrder } = require("../controllers/orderController");
// router.post("/create", createOrder);
// ✅ CREATE ORDER (FINAL WORKING VERSION)
router.post("/create", async (req, res) => {
  console.log("👉 ORDER API HIT");

  const { user_id, address_id, payment_method, total_amount, items } = req.body;

  console.log("BODY:", req.body);

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // 1️⃣ CREATE ORDER
    const [orderResult] = await connection.query(
      `INSERT INTO orders (user_id, address_id, total_amount, payment_method)
VALUES (?, ?, ?, ?)`,
      [user_id, address_id, total_amount, payment_method],
    );

    const orderId = orderResult.insertId;
    console.log("✅ Order created:", orderId);

    // 2️⃣ INSERT ITEMS
    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, item.price],
      );
    }
    

    console.log("✅ Items inserted");

    // 3️⃣ INSERT PAYMENT
    // 3️⃣ INSERT PAYMENT  ⭐ NEW CONCEPT ADDED
    const paymentStatus =
      payment_method.toLowerCase() === "upi" ? "pending" : "success";

    const [paymentResult] = await connection.query(
      `INSERT INTO payments (order_id, payment_method, payment_status, amount)
   VALUES (?, ?, ?, ?)`,
      [orderId, payment_method, paymentStatus, total_amount],
    );

    const paymentId = paymentResult.insertId;

    // 4️⃣ UPDATE ORDER
    // 4️⃣ UPDATE ORDER  ⭐ NEW CONCEPT ADDED
    const orderStatus =
      payment_method.toLowerCase() === "upi" ? "pending_payment" : "confirmed";

    await connection.query(
      `UPDATE orders SET payment_id = ?, order_status = ? WHERE id = ?`,
      [paymentId, orderStatus, orderId],
    );
    // 💰 WALLET DEDUCT
    // 💰 WALLET DEDUCT
    if (payment_method.toLowerCase() === "wallet") {
      // 💰 WALLET DEDUCT (SINGLE TABLE LOGIC)
      if (payment_method.toLowerCase() === "wallet") {
        console.log("💸 Deducting from purchase_wallet table");

        const [walletRows] = await connection.query(
          `SELECT pur_wallet FROM purchase_wallet WHERE user_id = ?`,
          [user_id],
        );

        if (!walletRows.length) {
          throw new Error("Wallet not found ❌");
        }

        const currentBalance = Number(walletRows[0].pur_wallet);
        const orderAmount = Number(total_amount);

        console.log("💰 Balance:", currentBalance);
        console.log("🧾 Order:", orderAmount);

        if (currentBalance < orderAmount) {
          throw new Error("Insufficient wallet balance ❌");
        }

        await connection.query(
          `UPDATE purchase_wallet
     SET pur_wallet = pur_wallet - ?
     WHERE user_id = ?`,
          [orderAmount, user_id],
        );

        console.log("✅ Wallet deducted");
      }
    }
    let shouldActivateUser = false;   // ⭐ NEW FLAG
    console.log("🔥 PV START");

// 👉 ONLY non-UPI orders (wallet போன்றவை)
if (payment_method.toLowerCase() !== "upi") {

  for (const item of items) {
    const [productRows] = await db.query(
      "SELECT pv, category_id FROM products WHERE id = ?",
      [item.product_id],
    );

    if (!productRows.length) continue;

    if (productRows[0].category_id === 7) {
      shouldActivateUser = true;
    }

    const pvValue = productRows[0].pv || 0;
    const pv = pvValue * item.quantity;
    const category_id = productRows[0].category_id;

    await distributePV(connection, user_id, pv, category_id); // ✅ only wallet
  }
}

    console.log("🔥 PV DONE");

    await connection.commit();
    // =====================================================
// ⭐ USER ACTIVATION AFTER ORDER CONFIRM ⭐
// =====================================================
if (shouldActivateUser) {
  console.log("🔥 ACTIVATING USER NOW");

  // 1️⃣ Activate user
  await db.query(
    "UPDATE users SET status='active' WHERE id=?",
    [user_id]
  );

  console.log("✅ USER STATUS SET TO ACTIVE");

  // 2️⃣ MLM active count trigger
  const [userRows] = await db.query(
    "SELECT placement_id, position FROM users WHERE id = ?",
    [user_id]
  );

  if (userRows.length > 0) {
    const parentRef = userRows[0].placement_id;
    const position = userRows[0].position;

    console.log("🔥 TRIGGER ACTIVE TREE:", parentRef, position);

    if (parentRef && position) {
      await updateActiveCounts(parentRef, position);
    }
  }
}
    // ⭐ MLM PV + Pair Generation (NEW CONCEPT)
    // await generatePurchasePairs();
    // await generateActivationPairs();

    console.log("✅ ORDER SUCCESS");

    res.json({
      success: true,
      orderId: orderId,
    });
  } catch (err) {
    console.error("❌ ORDER ERROR:", err);

    await connection.rollback();

    res.status(500).json({
      error: "Order failed",
    });
  } finally {
    connection.release();
  }
});
//// ✅ GET USER ORDERS
router.get("/user/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const [rows] = await db.query(
      `
  SELECT 
    o.id AS order_id,
    o.created_at,
    o.order_status,
    oi.id AS item_id,
    p.product_name,
    p.image_url AS image,   -- ⭐⭐⭐ THIS WAS MISSING
    oi.quantity,
    oi.price
  FROM orders o
  JOIN order_items oi ON o.id = oi.order_id
  JOIN products p ON oi.product_id = p.id
  WHERE o.user_id = ?
  ORDER BY o.id DESC
`,
      [userId],
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load orders" });
  }
});
// ✅ GET ADMIN ORDERS (🔥 FIX)
router.get("/admin", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        o.id,
        u.username AS customer,
          u.id AS customer_id, 
        o.total_amount AS amount,
        pay.transaction_id,
        pay.upi_mode,
        pay.payment_method,
        o.order_status AS status,
        o.created_at AS date
      FROM orders o
      JOIN users u ON o.user_id = u.id
      LEFT JOIN payments pay ON pay.order_id = o.id
      ORDER BY o.id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error("ADMIN ERROR:", err);
    res.status(500).json({ error: "Failed to load admin orders" });
  }
});
// ✅ GET ORDER PRODUCTS
router.get("/admin/:orderId/items", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        p.product_name,
        p.image_url,
        oi.quantity,
        oi.price
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `,
      [req.params.orderId]
    );

    res.json(rows);
  } catch (err) {
    console.error("ITEM ERROR:", err);
    res.status(500).json({ error: "Failed to load items" });
  }
});
// ✅ GET SELLER ORDERS (🔥 FIX)
router.get("/seller/:sellerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
     SELECT 
  o.id,
  u.username AS customer,
  p.product_name AS product,
  p.image_url AS image,   -- ⭐ ADD THIS LINE
  oi.quantity,
  oi.price AS amount,
  o.order_status AS status,
  o.created_at AS date
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id
WHERE p.seller_id = ?
ORDER BY o.id DESC
    `,
      [req.params.sellerId],
    );

    res.json(rows);
  } catch (err) {
    console.error("SELLER ERROR:", err);
    res.status(500).json({ error: "Failed to load seller orders" });
  }
});

// ✅ UPDATE STATUS
const { updateActiveCounts,updateActiveTotal  } = require("../utils/treeHelper"); // 🔥 ADD THIS TOP
router.put("/status/:orderId", async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { status } = req.body;

    // 1️⃣ OLD STATUS
    const [oldRows] = await connection.query(
      "SELECT order_status FROM orders WHERE id = ?",
      [req.params.orderId]
    );

    const oldStatus = oldRows[0]?.order_status;

    // 2️⃣ UPDATE STATUS
    await connection.query(
      "UPDATE orders SET order_status = ? WHERE id = ?",
      [status, req.params.orderId]
    );

    // 3️⃣ ONLY WHEN CONFIRMED
    if (status === "confirmed" && oldStatus !== "confirmed") {

      // ✅ GET USER FIRST
      const [orderRows] = await connection.query(
        "SELECT user_id FROM orders WHERE id = ?",
        [req.params.orderId]
      );

      if (!orderRows.length) return res.json({ success: true });

      const userId = orderRows[0].user_id;

      // ✅ GET ITEMS
      const [items] = await connection.query(`
        SELECT oi.quantity, p.pv, p.category_id
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `, [req.params.orderId]);

      // ✅ PV ADD
      for (const item of items) {
        const pv = (item.pv || 0) * item.quantity;

        console.log("🔥 ADDING PV:", pv);

        await distributePV(connection, userId, pv, item.category_id);
      }
      await connection.commit(); // ⭐ MUST

      console.log("✅ PV ADDED AFTER CONFIRM");
    }

    res.json({ success: true });

  } catch (err) {
    console.error("STATUS ERROR:", err);
    res.status(500).json({ error: "Failed to update status" });
  } finally {
    connection.release();
  }
});
// 🟣 SUBMIT UPI PAYMENT
router.post("/upi-payment", async (req, res) => {
  try {
    const { order_id, transaction_id, upi_mode } = req.body;

    console.log("UPI DATA:", req.body);

    // ✅ validation
    if (!transaction_id || !upi_mode) {
      return res.status(400).json({ error: "Missing data ❌" });
    }

    const [result] = await db.query(
      `
  UPDATE payments 
  SET 
    transaction_id = ?, 
    upi_mode = ?, 
    payment_status = 'submitted'
  WHERE order_id = ? 
  AND LOWER(payment_method) = 'upi'
`,
      [transaction_id, upi_mode, order_id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Payment not found ❌" });
    }

    res.json({ message: "UPI payment submitted ✅" });
  } catch (err) {
    console.error("UPI SAVE ERROR:", err);
    res.status(500).json({ error: "Failed to save payment" });
  }
});
// ==========================================
// ✅ GET USER ORDERS BY STATUS (PENDING)
// ✅ GET USER ORDERS (EXCEPT DELIVERY)
router.get("/user/:id/pending", async (req, res) => {
  const userId = req.params.id;

  try {
    const [orders] = await db.query(
      `
      SELECT 
        o.id AS order_id,
        o.created_at,
        o.order_status,
        oi.id AS item_id,
        p.product_name,
        p.image_url,
        oi.quantity,
        oi.price
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ?
      AND o.order_status != 'delivered'   -- ✅ FIXED
      ORDER BY o.id DESC
      `,
      [userId]
    );

    res.json(orders);
  } catch (err) {
    console.error("Pending orders error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
// ==========================================
// ✅ COMPLETED / SHIPPED ORDERS
// ✅ COMPLETED (DELIVERED) ORDERS
router.get("/user/:id/completed", async (req, res) => {
  const userId = req.params.id;

  try {
    const [orders] = await db.query(
      `
      SELECT 
        o.id AS order_id,
        o.created_at,
        o.order_status,
        oi.id AS item_id,
        p.product_name,
        p.image_url,
        oi.quantity,
        oi.price
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ?
      AND o.order_status = 'delivered'   -- ✅ FIXED
      ORDER BY o.id DESC
      `,
      [userId]
    );

    res.json(orders);
  } catch (err) {
    console.error("Completed orders error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ==========================================
// ✅ RETURN ORDERS (future use)
router.get("/user/:id/returns", async (req, res) => {
  const userId = req.params.id;

  try {
    const [orders] = await db.query(
      `
      SELECT 
        o.id AS order_id,
        o.created_at,
        o.order_status,
        oi.id AS item_id,
        p.product_name,
        p.image_url,   -- ✅ IMAGE VARUM
        oi.quantity,
        oi.price
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ?
      AND o.order_status = 'Returned'
      ORDER BY o.id DESC
    `,
      [userId],
    );
    res.json(orders);
  } catch (err) {
    console.error("Return orders error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
