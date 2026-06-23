const db = require("../config/db");

// ============================================
// 1. ADD PRODUCT
// ============================================
exports.addProduct = async (req, res) => {
  const {
    seller_id,
    product_name,
    description,
    price,
    cost_price,
    stock,
    quantity,

    weight,
    weight_unit, // ✅ ADD THIS LINE

    brand,
    subcategory_id,
    category_id,
    mrp,
    discount_percentage,
    tax,
    sku,
    warehouse_location,
    commission_margin,
    type,
  } = req.body;
  // 🔥 NOW calculate PV
  const [[settings]] = await db.query("SELECT hit_value FROM settings LIMIT 1");

  const hit = Number(settings?.hit_value || 1);

  const pv = hit > 0 ? (Number(commission_margin || 0) / hit).toFixed(2) : 0;

  console.log("🚀 Adding Product Started...");
  console.log("📥 BODY:", req.body);
  console.log("📸 FILES:", req.files);
  console.log("🧾 DESCRIPTION RECEIVED:", description);
  if (!subcategory_id) {
    return res.status(400).json({
      message: "Subcategory is required ❌",
    });
  }

  if (!product_name || !seller_id || !category_id) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    // ✅ GET CATEGORY NAME
    const [categoryResult] = await db.query(
      "SELECT category_name FROM categories WHERE category_id = ?",
      [Number(category_id)],
    );

    if (!categoryResult.length) {
      return res.status(400).json({ message: "Invalid category selected" });
    }

    const categoryName = categoryResult[0].category_name;

    // ✅ GET SUBCATEGORY NAME
    const [subCategoryResult] = await db.query(
      "SELECT subcategory_name FROM subcategories WHERE subcategory_id = ?",
      [Number(subcategory_id)],
    );

    const subCategoryName =
      subCategoryResult.length > 0 ? subCategoryResult[0].subcategory_name : "";

    // ✅ INSERT PRODUCT
    const productQuery = `
INSERT INTO products (
  seller_id,
  product_name,
  description,
  price,
  stock,
  category,
  image_url,
  status,
  brand,
  sub_category,
  weight,
  weight_unit,
  mrp,
  discount_percentage,
  tax,
  sku,
  warehouse_location,
  subcategory_id,
  category_id,
  cost_price,
  quantity,
    commission_margin 
 pv   -- ✅ ADD THIS
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`;
    const [insertResult] = await db.query(productQuery, [
      Number(seller_id),
      product_name,
      description || "No description",
      Number(price) || 0,
      // 🔥 FIX HERE
      Number(quantity) || 0,

      categoryName,
      "",
      "pending",

      brand || "",
      subCategoryName,

      weight || "", // 11
      weight_unit || "g", // 12 ✅ ADD THIS

      Number(mrp) || 0, // 13
      Number(discount_percentage) || 0, // 14
      Number(tax) || 0, // 15
      sku || "", // 16
      warehouse_location || "", // 17

      Number(subcategory_id) || 0, // 18
      Number(category_id) || 0, // 19

      Number(cost_price) || 0, // 20
      quantity ? Number(quantity) : 0,
      Number(commission_margin) || 0,
      pv, // 21 ✅ FINAL
    ]);
    const productId = insertResult.insertId;
    console.log(`✅ Product created with ID: ${productId}`);

    // ✅ SAVE IMAGES
    if (req.files && req.files.length > 0) {
      const mainImages = req.files
        .filter((file) => file.fieldname === "images")
        .map((file) => file.filename)
        .join(",");

      if (mainImages) {
        await db.query("UPDATE products SET image_url = ? WHERE id = ?", [
          mainImages,
          productId,
        ]);
      }
    }

    return res.json({
      message: "Product created successfully ✅",
      productId,
    });
  } catch (err) {
    console.error("❌ FULL ERROR:", err);

    return res.status(500).json({
      message: err.message || "Server error",
      error: err,
    });
  }
};

// ============================================
// 2. GET APPROVED PRODUCTS
// ============================================
exports.getApprovedProducts = async (req, res) => {
  try {
    const [result] = await db.query(`
  SELECT p.*, s.name AS seller_name, st.hit_value
  FROM products p
  LEFT JOIN sellers s ON p.seller_id = s.id
  JOIN settings st ON st.id = 1
  WHERE p.status = 'approved'
  ORDER BY p.id DESC
`);

    res.json(result);
  } catch (err) {
    console.error("❌ Error fetching products:", err.message);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// ============================================
// 3. GET ALL PRODUCTS (ADMIN)
// ============================================
exports.getAllProducts = async (req, res) => {
  try {
    const [results] = await db.query(`
  SELECT 
    p.*, 
    s.name as seller_name,

    -- ✅ SALES COUNT
    IFNULL(SUM(oi.quantity), 0) as sales,

    -- ✅ VIEWS (temporary 0 or later real)
    IFNULL(p.views, 0) as views

  FROM products p
  LEFT JOIN sellers s ON p.seller_id = s.id
  LEFT JOIN order_items oi ON oi.product_id = p.id

  GROUP BY p.id
  ORDER BY p.id DESC
`);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// ============================================
// 4. GET BY CATEGORY
// ============================================
exports.getByCategory = async (req, res) => {
  const { category_id } = req.params;

  try {
    const [result] = await db.query(
      `SELECT p.* FROM products p WHERE p.category_id = ? ORDER BY p.id DESC`,
      [Number(category_id)],
    );

    res.json(result);
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Error fetching products" });
  }
};

// ============================================
// 5. GET ALL CATEGORIES
// ============================================
exports.getAllCategories = async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT * FROM categories ORDER BY category_name ASC",
    );

    res.json(results);
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};

// ============================================
// 6. GET PRODUCT DETAILS
// ============================================
exports.getProductWithVariants = async (req, res) => {
  const { id } = req.params;

  try {
    // ✅ 1. INCREMENT VIEWS
    await db.query(
      "UPDATE products SET views = IFNULL(views, 0) + 1 WHERE id = ?",
      [Number(id)],
    );

    // ✅ 2. GET PRODUCT
    const [results] = await db.query(
      `SELECT p.*, s.name AS seller_name
       FROM products p
       LEFT JOIN sellers s ON p.seller_id = s.id
       WHERE p.id = ?`,
      [Number(id)],
    );

    if (!results.length) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(results[0]);
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Error fetching product" });
  }
};
// ============================================
// 7. GET SIMILAR PRODUCTS
// ============================================
exports.getSimilarProducts = async (req, res) => {
  const { subcategory_id } = req.params;

  try {
    const [result] = await db.query(
      `SELECT p.* FROM products p
       WHERE p.subcategory_id = ? AND p.status = 'approved'
       ORDER BY p.id DESC LIMIT 10`,
      [Number(subcategory_id)],
    );

    res.json(result);
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Error fetching similar products" });
  }
};

// ============================================
// 8. UPDATE STATUS
// ============================================
exports.updateProductStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!["approved", "rejected", "pending"].includes(status)) {
    return res.status(400).json({ message: "Invalid status ❌" });
  }

  try {
    await db.query("UPDATE products SET status = ? WHERE id = ?", [
      status,
      Number(id),
    ]);

    res.json({ message: "Product status updated successfully" });
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Failed to update status" });
  }
};

// ============================================
// 9. FILTER PRODUCTS
// ============================================
exports.filterProducts = async (req, res) => {
  const { category, subcategory, min, max, search } = req.query;

  let sql = `
    SELECT p.*
    FROM products p
    JOIN categories c ON p.category_id = c.category_id
    WHERE 1=1
  `;

  let values = [];

  if (category) {
    sql += " AND c.category_slug = ?";
    values.push(category);
  }

  if (subcategory) {
    sql += " AND p.subcategory_id = ?";
    values.push(Number(subcategory));
  }

  if (min && max) {
    sql += " AND p.price >= ? AND p.price <= ?";
    values.push(Number(min), Number(max));
  }

  if (search) {
    sql +=
      " AND (p.product_name LIKE ? OR p.description LIKE ? OR p.brand LIKE ?)";
    const term = `%${search}%`;
    values.push(term, term, term);
  }

  sql += " AND p.status = 'approved' ORDER BY p.id DESC";

  try {
    const [result] = await db.query(sql, values);
    res.json(result);
  } catch (err) {
    console.error("❌ Filter Error:", err.message);
    res.status(500).json({ message: "Filter failed" });
  }
};
// ============================================
// 🔥 ADMIN EDIT PRODUCT
// ============================================
// 🔥 ADMIN EDIT PRODUCT
// ============================================
exports.adminEditProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      product_name,
      description,
      price,
      cost_price,
      quantity,
      weight,
      weight_unit,
      commission_margin,
      category_id,
      subcategory_id,
    } = req.body;

    // 🔥 STEP 1: Get existing product
    const [[existing]] = await db.query(
      "SELECT pv, commission_margin FROM products WHERE id = ?",
      [id],
    );

    if (!existing) {
      return res.status(404).json({ error: "Product not found" });
    }

    let pv = existing.pv;

    // 🔥 STEP 2: Only recalculate if commission OR category changed
    // 🔥 STEP 2: Only recalculate if commission OR category changed
    if (commission_margin !== undefined || category_id !== undefined) {
      const [[settings]] = await db.query(
        "SELECT hit_value, purchase_hit FROM settings LIMIT 1",
      );

      let hitValue = 1;

      // 🔴 ACTIVATION
      if (Number(category_id) === 7) {
        hitValue = Number(settings?.hit_value || 1);
      }
      // 🟢 PURCHASE
      else {
        hitValue = Number(settings?.purchase_hit || 1);
      }

      pv =
        hitValue > 0
          ? (Number(commission_margin || 0) / hitValue).toFixed(2)
          : 0;
    }

    // 🔥 STEP 3: Update product
    const sql = `
    UPDATE products SET
      product_name = ?,
      description = ?,
      price = ?,
      cost_price = ?,
      quantity = ?,
      weight = ?,
      weight_unit = ?,
      commission_margin = ?,
      pv = ?,
      category_id = ?,
      subcategory_id = ?
    WHERE id = ?
    `;

    await db.query(sql, [
      product_name,
      description,
      Number(price),
      Number(cost_price),
      Number(quantity),
      Number(weight),
      weight_unit,
      Number(commission_margin),
      pv,
      Number(category_id),
      Number(subcategory_id),
      id,
    ]);

    res.json({
      success: true,
      message: "✅ Product updated successfully",
      pv,
    });
  } catch (err) {
    console.error("❌ ADMIN EDIT ERROR:", err);
    res.status(500).json({ error: "Update failed" });
  }
};
// ============================================
// 🔥 SELLER DASHBOARD DATA
// ============================================
exports.getSellerDashboard = async (req, res) => {
  const { seller_id } = req.params;

  try {
    // ✅ TOTAL PRODUCTS
    const [products] = await db.query(
      "SELECT COUNT(*) as totalProducts FROM products WHERE seller_id = ?",
      [seller_id],
    );

    // ✅ TOTAL ORDERS (FIXED QUERY 🔥)
    const [orders] = await db.query(
      `SELECT COUNT(DISTINCT o.id) as totalOrders
       FROM orders o
       JOIN order_items oi ON o.id = oi.order_id
       JOIN products p ON oi.product_id = p.id
       WHERE p.seller_id = ?`,
      [seller_id],
    );

    // ✅ TOTAL REVENUE
    const [revenue] = await db.query(
      `SELECT SUM(oi.quantity * oi.price) as totalRevenue
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE p.seller_id = ?`,
      [seller_id],
    );

    res.json({
      totalProducts: products[0].totalProducts || 0,
      totalOrders: orders[0].totalOrders || 0,
      totalRevenue: revenue[0].totalRevenue || 0,
    });
  } catch (err) {
    console.error("❌ Dashboard Error:", err);
    res.status(500).json({ message: "Dashboard fetch failed" });
  }
};
