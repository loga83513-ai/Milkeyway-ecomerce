const db = require("../config/db")

// 🔥 COPY FROM FRONTEND (category-data.ts)
const categories = [
  {
    name: "Clothing",
    slug: "clothing",
    children: [
      { name: "Western" },
      { name: "Ethnic" }
    ]
  },
  {
    name: "Electronics",
    slug: "electronics",
    children: [
      { name: "Mobiles" },
      { name: "Laptops" }
    ]
  }
]

async function seed() {
  try {
    for (let cat of categories) {

      // 👉 INSERT CATEGORY
      const categoryResult = await new Promise((resolve, reject) => {
        db.query(
          "INSERT INTO categories (name, slug) VALUES (?, ?)",
          [cat.name, cat.slug],
          (err, result) => {
            if (err) reject(err)
            else resolve(result)
          }
        )
      })

      const categoryId = categoryResult.insertId

      // 👉 INSERT SUBCATEGORIES
      for (let sub of cat.children) {
        await new Promise((resolve, reject) => {
          db.query(
            "INSERT INTO subcategories (category_id, name) VALUES (?, ?)",
            [categoryId, sub.name],
            (err) => {
              if (err) reject(err)
              else resolve()
            }
          )
        })
      }
    }

    console.log("✅ Categories Seeded Successfully")
    process.exit()

  } catch (err) {
    console.error(err)
    process.exit()
  }
}

seed()