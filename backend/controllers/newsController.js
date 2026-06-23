const db = require("../config/db");

// ➕ CREATE NEWS
exports.createNews = async (req, res) => {
  try {
    const { title, content } = req.body;

    await db.query(
      "INSERT INTO news (title, content) VALUES (?, ?)",
      [title, content]
    );

    res.json({ message: "News added ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📄 GET NEWS
exports.getNews = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM news ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ UPDATE NEWS
exports.updateNews = async (req, res) => {
  try {
    const { title, content } = req.body;

    await db.query(
      "UPDATE news SET title = ?, content = ? WHERE id = ?",
      [title, content, req.params.id]
    );

    res.json({ message: "Updated ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ DELETE NEWS
exports.deleteNews = async (req, res) => {
  try {
    await db.query("DELETE FROM news WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};