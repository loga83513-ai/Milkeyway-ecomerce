// Debug script to check categories and subcategories
// Run this in your backend folder: node debug-categories.js

const db = require("./config/db");

console.log("🔍 Debugging Categories & Subcategories...\n");

// 1. Check categories table structure
console.log("📋 CATEGORIES TABLE STRUCTURE:");
db.query("DESCRIBE categories", (err, result) => {
  if (err) {
    console.error("❌ Error:", err.message);
  } else {
    console.table(result);
  }

  // 2. Check subcategories table structure
  console.log("\n📋 SUBCATEGORIES TABLE STRUCTURE:");
  db.query("DESCRIBE subcategories", (err, result) => {
    if (err) {
      console.error("❌ Error:", err.message);
    } else {
      console.table(result);
    }

    // 3. Show ALL categories
    console.log("\n✅ ALL CATEGORIES:");
    db.query("SELECT * FROM categories", (err, result) => {
      if (err) {
        console.error("❌ Error:", err.message);
      } else {
        console.table(result);
        console.log(`\n📊 Total categories: ${result.length}`);
      }

      // 4. Show ALL subcategories
      console.log("\n✅ ALL SUBCATEGORIES:");
      db.query("SELECT * FROM subcategories", (err, result) => {
        if (err) {
          console.error("❌ Error:", err.message);
        } else {
          console.table(result);
          console.log(`\n📊 Total subcategories: ${result.length}`);
        }

        // 5. Show categories with subcategory count
        console.log("\n✅ CATEGORIES WITH SUBCATEGORY COUNT:");
        db.query(
          `SELECT c.*, COUNT(s.id) as sub_count 
           FROM categories c 
           LEFT JOIN subcategories s ON c.id = s.category_id 
           GROUP BY c.id`,
          (err, result) => {
            if (err) {
              console.error("❌ Error:", err.message);
            } else {
              console.table(result);
            }

            // 6. Test the API response format
            console.log("\n✅ API RESPONSE FORMAT TEST:");
            db.query(
              `SELECT 
                 id as category_id, 
                 COALESCE(category_name, name) as category_name,
                 COALESCE(category_slug, slug) as category_slug
               FROM categories 
               ORDER BY COALESCE(category_name, name) ASC`,
              (err, result) => {
                if (err) {
                  console.error("❌ Error:", err.message);
                } else {
                  console.log("Categories API will return:");
                  console.table(result);
                }

                // 7. Test subcategories API format
                console.log("\n✅ SUBCATEGORIES API FORMAT TEST:");
                db.query(
                  `SELECT 
                     id as subcategory_id,
                     COALESCE(subcategory_name, name) as subcategory_name,
                     category_id
                   FROM subcategories 
                   ORDER BY category_id, COALESCE(subcategory_name, name) ASC`,
                  (err, result) => {
                    if (err) {
                      console.error("❌ Error:", err.message);
                    } else {
                      console.log("Subcategories API will return:");
                      console.table(result);
                    }

                    // 8. Test filtering logic
                    console.log("\n✅ FILTERING TEST (example: category_id = 1):");
                    db.query(
                      `SELECT 
                         id as subcategory_id,
                         COALESCE(subcategory_name, name) as subcategory_name,
                         category_id
                       FROM subcategories 
                       WHERE category_id = 1`,
                      (err, result) => {
                        if (err) {
                          console.error("❌ Error:", err.message);
                        } else {
                          console.log(
                            result.length > 0
                              ? `✅ Found ${result.length} subcategories:`
                              : "❌ No subcategories found"
                          );
                          console.table(result);
                        }

                        db.end();
                        console.log("\n✅ Debug complete!");
                      }
                    );
                  }
                );
              }
            );
          }
        );
      });
    });
  });
});
