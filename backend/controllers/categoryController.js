const db = require("../config/db");

// ✅ GET ALL CATEGORIES
exports.getCategories = async (req, res) => {
  const query = `
 SELECT 
  c.category_id,
  c.category_name,
  c.category_slug,
  c.image,
  s.subcategory_id,
  s.subcategory_name
FROM categories c
LEFT JOIN subcategories s 
  ON c.category_id = s.category_id
  AND LOWER(s.status) = 'active'
WHERE LOWER(c.status) = 'active'
  `;

  try {
    const [results] = await db.query(query);

    const grouped = {};

    results.forEach(row => {
      if (!grouped[row.category_id]) {
      grouped[row.category_id] = {
  category_id: row.category_id,
  category_name: row.category_name,
  category_slug: row.category_slug,
  image: row.image,   // ✅ ADD THIS
  children: []
};
      }

      if (row.subcategory_id) {
       grouped[row.category_id].children.push({
  subcategory_id: row.subcategory_id,
  subcategory_name: row.subcategory_name
});
      }
    });

    res.json(Object.values(grouped));

  } catch (err) {
    console.error("❌ Category Fetch Error:", err);
    res.status(500).json({ message: "Error ❌" });
  }
};


// ✅ ONLY SUBCATEGORIES
exports.getOnlySubcategories = async (req, res) => {
  const query = `
    SELECT 
      subcategory_id,
      subcategory_name,
      category_id
    FROM subcategories
    WHERE status = 'active'
    ORDER BY subcategory_name ASC
  `;

  try {
    const [results] = await db.query(query);
    res.json(results);
  } catch (err) {
    console.error("❌ Subcategory Fetch Error:", err);
    res.status(500).json({ message: "Error ❌" });
  }
};
// ✅ ADD CATEGORY
exports.addCategory = async (req, res) => {
  const { name } = req.body;

  const slug = name.toLowerCase().replace(/\s+/g, "-");
  const image = "/images/default.jpg"; // default image

  try {
    await db.query(
      "INSERT INTO categories (category_name, category_slug, image, status) VALUES (?, ?, ?, 'active')",
      [name, slug, image]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Add category error:", err);
    res.status(500).json({ success: false });
  }
};
exports.addSubcategory = async (req, res) => {
  const { category_id, name } = req.body;

  try {
    await db.query(
      "INSERT INTO subcategories (subcategory_name, category_id, status) VALUES (?, ?, 'active')",
      [name, category_id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
exports.deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("DELETE FROM categories WHERE category_id=?", [id]);
    res.json({ success: true });
  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).json({ success: false });
  }
};
exports.deleteSubcategory = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("DELETE FROM subcategories WHERE subcategory_id = ?", [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};
// ✅ UPDATE CATEGORY
exports.updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  let image = null;

  if (req.file) {
    image = "/uploads/" + req.file.filename;
  }

  try {
    if (image) {
      await db.query(
        "UPDATE categories SET category_name=?, image=? WHERE category_id=?",
        [name, image, id]
      );
    } else {
      await db.query(
        "UPDATE categories SET category_name=? WHERE category_id=?",
        [name, id]
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};