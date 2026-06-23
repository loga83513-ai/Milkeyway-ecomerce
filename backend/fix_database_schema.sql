-- Database Schema Fix Script
-- Run this if your database has wrong column names

-- WHO THIS IS FOR:
-- ✅ If your products table has `image_urls` (plural) instead of `image_url` (singular)
-- ✅ If your product_variants table has `image` instead of `image_url`
-- ✅ If variants table is empty with no data being stored

-- HOW TO RUN:
-- Option 1: Save this file and run:
--   mysql -u root -p meesho_db < database_fix.sql
--
-- Option 2: Copy sections and paste into MySQL command line

USE meesho_db;

-- ===================================================
-- 🔄 STEP 1: Check Current Schema
-- ===================================================
-- Run this to see what columns exist:
-- DESCRIBE products;
-- DESCRIBE product_variants;

-- ===================================================
-- ✅ STEP 3: Add cost_price to products
-- ===================================================

-- Add cost_price column if missing
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS cost_price DECIMAL(10,2) DEFAULT 0;


-- ===================================================
-- ✅ STEP 3: Verify All Columns Match Schema
-- ===================================================

-- Verify products table structure (should show image_url singular):
DESCRIBE products;

-- Verify product_variants table structure (should show image_url singular):
DESCRIBE product_variants;

-- ===================================================
-- ⚠️  IF YOU NEED TO RESET COMPLETELY
-- ===================================================
-- **WARNING: This will DELETE ALL DATA**
-- Only run this if columns beyond repair or old data is fine to lose

-- Option A: Drop and recreate specific tables:
/*
DROP TABLE IF EXISTS product_variants;
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT,
    product_name VARCHAR(150),
    description TEXT,
    price DECIMAL(10,2),
    stock INT,
    category_id INT,
    subcategory_id INT,
    image_url VARCHAR(255),
    brand VARCHAR(100),
    mrp DECIMAL(10,2),
    discount_percentage INT,
    tax DECIMAL(5,2),
    sku VARCHAR(100),
    warehouse_location VARCHAR(255),
    type VARCHAR(20),
    status ENUM('pending','approved','rejected'),
    category VARCHAR(100),
    sub_category VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (seller_id) REFERENCES users(id),
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (subcategory_id) REFERENCES subcategories(id)
);

CREATE TABLE product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    color VARCHAR(50),
    size VARCHAR(50),
    price DECIMAL(10,2),
    stock INT,
    image_url VARCHAR(255),
    
    FOREIGN KEY (product_id) REFERENCES products(id)
);
*/

-- Option B: Drop entire database and recreate:
-- import fresh dbsql.txt file

-- ===================================================
-- ✅ STEP 5: After Fixes, Test
-- ===================================================

-- Check products table:
SELECT id, product_name, image_url, status FROM products LIMIT 5;

-- Check product_variants table:
SELECT id, product_id, color, size, price, image_url FROM product_variants LIMIT 5;

-- If both show correct columns, you're ready to restart servers!

-- ===================================================
-- ✅ VERIFICATION QUERIES
-- ===================================================

-- Count products by status:
SELECT status, COUNT(*) as count FROM products GROUP BY status;

-- Find products with images:
SELECT product_name, image_url FROM products WHERE image_url IS NOT NULL AND image_url != '';

-- Find variants with images:
SELECT product_id, color, size, image_url FROM product_variants WHERE image_url IS NOT NULL AND image_url != '';

-- Check for any NULL image columns:
SELECT COUNT(*) FROM products WHERE image_url IS NULL;
SELECT COUNT(*) FROM product_variants WHERE image_url IS NULL;
