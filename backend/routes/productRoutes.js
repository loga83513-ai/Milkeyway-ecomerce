const express = require("express")
const router = express.Router()

const productController = require("../controllers/productController")
const upload = require("../config/multer")
const db = require("../config/db")
const { getSellerDashboard } = require("../controllers/productController");

// ✅ FIRST put this
router.get("/lowest-price", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT * FROM products
      WHERE status = 'approved'
      ORDER BY price ASC
      LIMIT 20
    `)

    res.json(rows)
  } catch (err) {
    console.error("❌ Lowest price error:", err)
    res.status(500).json({ message: "Error fetching product" })
  }
})


// ==============================
// ✅ ADD PRODUCT
// ==============================
router.post("/add", upload.any(), productController.addProduct)


// ==============================
// ✅ GET ALL APPROVED PRODUCTS (Home)
// ==============================
router.get("/", productController.getApprovedProducts)


// ==============================
// ✅ GET ALL PRODUCTS (ADMIN)
// ==============================
router.get("/all", productController.getAllProducts)
router.put("/admin-edit/:id", productController.adminEditProduct);
router.get("/dashboard/:seller_id", productController.getSellerDashboard);


// ==============================
// ✅ GET BY CATEGORY
// ⚠️ IMPORTANT: use category_id (not slug unless handled)
// ==============================
router.get("/category/:category_id", productController.getByCategory)
// ✅ GET BY CATEGORY SLUG (NEW)
router.get("/category/slug/:slug", async (req, res) => {
  const { slug } = req.params

  try {
    const [rows] = await db.query(
      `
      SELECT p.*, s.hit_value
      FROM products p
      JOIN categories c ON p.category_id = c.category_id
      JOIN settings s ON s.id = 1
      WHERE c.category_slug = ?
      AND p.status = 'approved'
      `,
      [slug]
    )

    res.json(rows)
  } catch (err) {
    console.error("❌ Product fetch error:", err)
    res.status(500).json({ message: "Error fetching products" })
  }
})


// ==============================
// ✅ SEARCH PRODUCTS
// ==============================
router.get("/search/:query", (req, res) => {
  const { query } = req.params

  const sql = `
    SELECT * FROM products
    WHERE (product_name LIKE ? OR description LIKE ?)
    AND status = 'approved'
  `

  const search = `%${query}%`

  db.query(sql, [search, search], (err, result) => {
    if (err) return res.status(500).json(err)
    res.json(result)
  })
})


// ==============================
// ✅ SIMILAR PRODUCTS
// ==============================
router.get("/similar/:subcategory_id", productController.getSimilarProducts)


// ==============================
// ✅ ADMIN STATUS UPDATE
// ==============================
router.put("/status/:id", productController.updateProductStatus)
// ✅ FILTER PRODUCTS
router.get("/filter", productController.filterProducts)


// ==============================
// ✅ GET SINGLE PRODUCT (DETAIL PAGE)
// ⚠️ MUST BE LAST (VERY IMPORTANT)
// ==============================
router.get("/:id", productController.getProductWithVariants)
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});




module.exports = router