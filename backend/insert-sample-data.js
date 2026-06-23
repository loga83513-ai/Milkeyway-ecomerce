// Script to insert sample products for testing
const db = require("./config/db");

const products = [
  // Men's T-shirts
  { seller_id: 1, product_name: 'Blue Cotton T-Shirt', description: 'Premium cotton t-shirt', price: 299, stock: 50, category: 'Men', sub_category: 'T-shirts', subcategory_id: 11, image_url: 'tshirt.jpg', status: 'approved' },
  { seller_id: 1, product_name: 'White Casual T-Shirt', description: 'Classic white t-shirt', price: 249, stock: 100, category: 'Men', sub_category: 'T-shirts', subcategory_id: 11, image_url: 'tshirt2.jpg', status: 'approved' },
  
  // Men's Shirts
  { seller_id: 1, product_name: 'Black Formal Shirt', description: 'Black formal shirt', price: 899, stock: 30, category: 'Men', sub_category: 'Shirts', subcategory_id: 12, image_url: 'shirt.jpg', status: 'approved' },
  
  // Men's Jeans
  { seller_id: 1, product_name: 'Blue Denim Jeans', description: 'Comfortable blue jeans', price: 799, stock: 75, category: 'Men', sub_category: 'Jeans', subcategory_id: 13, image_url: 'jeans.jpg', status: 'approved' },
  
  // Women's Ethnic - Sarees
  { seller_id: 1, product_name: 'Red Silk Saree', description: 'Elegant red silk saree', price: 1999, stock: 15, category: 'Women Ethnic', sub_category: 'Sarees', subcategory_id: 7, image_url: 'saree.jpg', status: 'approved' },
  { seller_id: 1, product_name: 'Blue Cotton Saree', description: 'Comfortable blue saree', price: 899, stock: 25, category: 'Women Ethnic', sub_category: 'Sarees', subcategory_id: 7, image_url: 'saree2.jpg', status: 'approved' },
  
  // Women's Ethnic - Kurtis
  { seller_id: 1, product_name: 'Red Cotton Kurti', description: 'Comfortable red kurti', price: 499, stock: 60, category: 'Women Ethnic', sub_category: 'Kurtis', subcategory_id: 8, image_url: 'kurti.jpg', status: 'approved' },
  
  // Electronics - Mobiles
  { seller_id: 1, product_name: 'iPhone 15 Pro', description: 'Latest iPhone with advanced features', price: 79999, stock: 20, category: 'Electronics', sub_category: 'Mobiles', subcategory_id: 35, image_url: 'iphone.jpg', status: 'approved' },
  { seller_id: 1, product_name: 'Samsung Galaxy S24', description: 'Premium Samsung smartphone', price: 69999, stock: 18, category: 'Electronics', sub_category: 'Mobiles', subcategory_id: 35, image_url: 'samsung.jpg', status: 'approved' },
  
  // Electronics - Accessories
  { seller_id: 1, product_name: 'Wireless Earbuds Pro', description: 'High quality earbuds with noise cancellation', price: 5999, stock: 100, category: 'Electronics', sub_category: 'Accessories', subcategory_id: 36, image_url: 'earbuds.jpg', status: 'approved' },
];

let inserted = 0;

products.forEach((product, index) => {
  const sql = `
    INSERT INTO products 
    (seller_id, product_name, description, price, stock, category, sub_category, subcategory_id, image_url, status) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(sql, [
    product.seller_id,
    product.product_name,
    product.description,
    product.price,
    product.stock,
    product.category,
    product.sub_category,
    product.subcategory_id,
    product.image_urls,
    product.status
  ], (err) => {
    if (err) {
      console.error(`❌ Error inserting product ${index + 1}:`, err.message);
    } else {
      inserted++;
      console.log(`✅ Inserted: ${product.product_name}`);
    }
    
    // Close connection when all done
    if (index === products.length - 1) {
      setTimeout(() => {
        db.end(() => {
          console.log(`\n✅ Successfully inserted ${inserted}/${products.length} sample products!`);
          process.exit(0);
        });
      }, 500);
    }
  });
});
