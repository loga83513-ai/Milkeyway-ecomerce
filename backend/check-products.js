// Check products in database
const db = require("./config/db");

db.query('SELECT id, product_name, image_url FROM products WHERE status="approved" LIMIT 5', (err, res) => {
  if (err) {
    console.error("Error:", err);
  } else {
    console.log("Products:", res);
  }
  db.end();
});