const express = require("express");
const router = express.Router();
const db = require("../config/db"); // ✅ FIXED

// ➕ Add to Cart
router.post("/add", (req, res) => {
    console.log(req.body);
  const { user_id, product_id, quantity } = req.body;

  const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";
  db.query(sql, [user_id, product_id, quantity], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to add to cart" });
    }
    res.json({ message: "Item added to cart ✅" });
  });
});

// 📥 Get Cart Items
router.get("/:userId", (req, res) => {
  const sql = "SELECT * FROM cart WHERE user_id = ?";
  db.query(sql, [req.params.userId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch cart" });
    }
    res.json(result);
  });
});

// ❌ Remove Item
router.delete("/remove/:id", (req, res) => {
  const sql = "DELETE FROM cart WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to remove item" });
    }
    res.json({ message: "Item removed ❌" });
  });
});

// 🔄 Update Quantity
router.put("/update/:id", (req, res) => {
  const { quantity } = req.body;

  const sql = "UPDATE cart SET quantity = ? WHERE id = ?";
  db.query(sql, [quantity, req.params.id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to update quantity" });
    }
    res.json({ message: "Quantity updated 🔄" });
  });
});

module.exports = router;