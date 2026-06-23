const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../middleware/upload");

// ✅ IMPORT CONTROLLER
const categoryController = require("../controllers/categoryController");

// ✅ GET
router.get("/", categoryController.getCategories);
router.get("/subcategories", categoryController.getOnlySubcategories);

// ✅ ADD CATEGORY (WITH IMAGE)
router.post("/add", upload.single("image"), async (req, res) => {
  const { name } = req.body;

  const imagePath = req.file
    ? `/uploads/${req.file.filename}`
    : "/uploads/default.jpg";

  await db.query(
    "INSERT INTO categories (category_name, image, status) VALUES (?, ?, 'active')",
    [name, imagePath]
  );

  res.json({ success: true });
});

// ✅ ADD SUBCATEGORY
router.post("/add-sub", categoryController.addSubcategory);

// ✅ DELETE
router.delete("/:id", categoryController.deleteCategory);
router.delete("/sub/:id", categoryController.deleteSubcategory);

// ✅ UPDATE
router.put("/:id", upload.single("image"), categoryController.updateCategory);

module.exports = router;