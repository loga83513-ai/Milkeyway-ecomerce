// Check database schema
const db = require("./config/db");

db.query("DESCRIBE products", (err, result) => {
  if (err) {
    console.error("❌ Error:", err.message);
  } else {
    console.log("\n📋 PRODUCTS TABLE SCHEMA:");
    console.log(JSON.stringify(result, null, 2));
  }
  
  db.end();
});
