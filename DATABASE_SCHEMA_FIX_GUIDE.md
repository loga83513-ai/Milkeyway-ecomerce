# 🔧 DATABASE SCHEMA & IMAGE FIX GUIDE

## Issues Fixed

### 1. ✅ Column Name Mismatches (Backend & Frontend)
| Issue | Was Using | Should Use | Fixed |
|-------|----------|-----------|-------|
| Products table | `image_urls` (plural) | `image_url` (singular) | ✅ |
| Product variants | `image` | `image_url` | ✅ |
| SELECT variant image | `v.image` | `v.image_url` | ✅ |
| Frontend references | `image_urls` everywhere | `image_url` | ✅ |

### 2. Product Insert Missing `image_url` Column
- **Before**: INSERT didn't include image_url at all
- **After**: ✅ Now includes `image_url, ''` with empty string default

### 3. Frontend Not Mapping to Backend Response
- **Before**: Variant was mapped to `v.image` but backend returned `v.image_url`
- **After**: ✅ Frontend now correctly maps `v.image_url`

---

## Database Schema Fixes Required

**IMPORTANT**: Your database may still have the OLD schema. You need to either:
- Option A: Create fresh database with correct schema
- Option B: Alter existing table to match new names

### Option A: Fresh Database (RECOMMENDED)

```bash
# 1. Drop old database
mysql -u root -p -e "DROP DATABASE meesho_db;"

# 2. Create new database
mysql -u root -p -e "CREATE DATABASE meesho_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 3. Import fresh schema
mysql -u root -p meesho_db < backend/dbsql.txt

# 4. Verify schema
mysql -u root -p -e "DESCRIBE meesho_db.products;" # Should show: image_url (singular)
mysql -u root -p -e "DESCRIBE meesho_db.product_variants;" # Should show: image_url (singular)
```

### Option B: Alter Existing Tables

If you have existing data:

```bash
# 1. Rename columns in products table
mysql -u root -p meesho_db -e "
ALTER TABLE products 
CHANGE COLUMN image_urls image_url VARCHAR(255);
"

# 2. Rename columns in product_variants (if needed)
mysql -u root -p meesho_db -e "
ALTER TABLE product_variants
CHANGE COLUMN image image_url VARCHAR(255);
"

# 3. Verify
mysql -u root -p meesho_db -e "DESCRIBE products;"
mysql -u root -p meesho_db -e "DESCRIBE product_variants;"
```

---

## Complete Schema (After Fixes)

### Products Table
```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT,
    product_name VARCHAR(150),
    description TEXT,
    price DECIMAL(10,2),
    stock INT,
    category_id INT,
    subcategory_id INT,
    image_url VARCHAR(255),          ← USE THIS (singular)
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
```

### Product_Variants Table  
```sql
CREATE TABLE product_variants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT,
  color VARCHAR(50),
  size VARCHAR(50),
  price DECIMAL(10,2),
  stock INT,
  image_url VARCHAR(255),           ← USE THIS (singular)
  
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

---

## Backend Code Fixes Applied

### Fix 1: productController.js - Product INSERT
```javascript
// ✅ NOW INCLUDES image_url
const productQuery = `
  INSERT INTO products 
  (seller_id, product_name, description, price, stock, category, sub_category, 
   brand, mrp, discount_percentage, tax, sku, warehouse_location, 
   subcategory_id, type, status, image_url)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '')`;
```

### Fix 2: productController.js - Image UPDATE
```javascript
// ✅ NOW USES image_url (singular)
db.query("UPDATE products SET image_url = ? WHERE id = ?", [mainImages, productId], ...)
```

### Fix 3: productController.js - Variant INSERT
```javascript
// ✅ NOW USES image_url (singular) as column name
const insertVariantsQuery = `
  INSERT INTO product_variants (product_id, color, size, price, stock, image_url) VALUES ?`;
```

### Fix 4: productController.js - Product+Variant SELECT
```javascript
// ✅ NOW USES image_url and v.image_url AS variant_image
const query = `
    SELECT 
      p.id, p.product_id, p.seller_id, p.product_name, p.description,
      p.price, p.stock, p.category, p.sub_category, p.subcategory_id,
      p.image_url,  ← FIXED
      p.brand, p.mrp, p.discount_percentage, p.tax, p.sku, 
      p.warehouse_location, p.type, p.status,
      v.id AS variant_id, v.color, v.size,
      v.price AS variant_price, v.stock AS variant_stock,
      v.image_url AS variant_image  ← FIXED
    FROM products p
    LEFT JOIN product_variants v ON p.id = v.product_id
    WHERE p.id = ?`;
```

---

## Frontend Code Fixes Applied

### Fix 1: featured-sections.tsx
```javascript
// ✅ NOW CHECKS image_url (singular)
finalData = finalData.filter(
  (p) => p.image_url && p.image_url !== "null"
)

// ✅ NOW USES image_url
const imageUrl = product.image_url
  ? `http://localhost:5000/uploads/${product.image_url.split(",")[0]}`
  : "https://via.placeholder.com/300x300?text=No+Image"
```

### Fix 2: product/[id]/page.tsx - Variant Mapping
```javascript
// ✅ NOW MAPS v.image_url (from backend)
.map((v: any) => ({
  id: v.id,
  color: v.color || "Default",
  size: v.size || "Default",
  price: v.price || data.price || 0,
  stock: v.stock !== undefined ? v.stock : data.stock || 0,
  image: v.image_url  ← FIXED
}))
```

### Fix 3: product/[id]/page.tsx - Image Display
```javascript
// ✅ NOW USES image_url (singular)
if (product?.image_url) {
  const urls = product.image_url.split(",")...  ← FIXED
}
```

### Fix 4: admin/products/page.tsx
```javascript
// ✅ NOW USES image_url (singular)
{editingProduct.image_url?.split(",").map(...)}
```

### Fix 5: category/[slug]/page.tsx
```javascript
// ✅ NOW USES image_url (singular)
product?.image_url
  ? `http://localhost:5000/uploads/${product.image_url.split(",")[0]}`
```

### Fix 6: product-card.tsx
```javascript
// ✅ NOW USES image_url (singular)
if (product?.image_url && typeof product.image_url === "string") {
  const firstImage = product.image_url.split(",")[0].trim()
}
```

---

## Step-by-Step Fix Process

### Step 1: Set Up Fresh Database
```bash
# Option A: Drop and recreate (if no valuable data)
mysql -u root -p meesho_db < backend/dbsql.txt

# OR Option B: Alter tables (if you have data to keep)
# Follow the ALTER commands above
```

### Step 2: Restart Backend
```bash
cd backend
npm start
# Backend will now use correct column names
```

### Step 3: Restart Frontend
```bash
cd frontend
npm run dev
# Frontend now reads correct column names
```

### Step 4: Test the Complete Flow

**A. Add a Product**
```bash
1. Go to http://localhost:3000/seller/products/add
2. Fill in product details
3. Add 2+ variants (different colors/sizes)
4. Upload main product image
5. Upload per-variant images
6. Submit
```

**B. Verify in Database**
```bash
# Check product was created with image
mysql -u root -p meesho_db -e "
  SELECT id, product_name, image_url, status FROM products LIMIT 5;
"
# Should show: image_url has filename(s)

# Check variants were created with images
mysql -u root -p meesho_db -e "
  SELECT id, product_id, color, size, price, image_url FROM product_variants LIMIT 5;
"
# Should show: image_url has filename for each variant
```

**C. Approve in Admin**
```bash
1. Go to http://localhost:3000/admin/products
2. Click "Approve" on your test product
3. Should show success message
```

**D. See on Home Page**
```bash
1. Go to http://localhost:3000
2. Look for product in "Trending Now" section
3. Should have image visible
```

**E. Click Product & Select Variant**
```bash
1. Click product card
2. Should go to /product/[id]
3. Should show:
   - Product image with variant image
   - Multiple images in gallery
   - Color and size options
   - Correct price for selected variant
   - Correct stock for selected variant
4. Change variant
5. Image/price/stock should update dynamically
```

**F. Verify Similar Products**
```bash
1. Bottom of product page should show:
   - "Recommended Products" section
   - 4-8 similar products from same subcategory
   - Each with working image and price
```

---

## Troubleshooting

### Issue: Still Showing ₹0 Price
**Cause**: Database still has NULL values or schema not updated

**Fix**:
```bash
# 1. Check database schema
mysql -u root -p meesho_db -e "DESCRIBE products;"
# Look for columns: image_url (singular), price, etc.

# 2. Check actual data
mysql -u root -p meesho_db -e "SELECT * FROM products LIMIT 1\G"
# Should show actual values, not NULL

# 3. If schema is wrong, alter it
mysql -u root -p meesho_db -e "
ALTER TABLE products CHANGE COLUMN image_urls image_url VARCHAR(255);
"
```

### Issue: No Variants Showing
**Cause**: Variants not inserting or schema mismatch

**Fix**:
```bash
# Check variant storage
mysql -u root -p meesho_db -e "
SELECT * FROM product_variants WHERE product_id = 1 LIMIT 5;
"

# If image_url column missing, alter it
mysql -u root -p meesho_db -e "
ALTER TABLE product_variants CHANGE COLUMN image image_url VARCHAR(255);
"
```

### Issue: Images Not Loading
**Cause**: Filename not stored or wrong path

**Fix**:
```bash
# Check if filenames are stored
mysql -u root -p meesho_db -e "
SELECT product_name, image_url FROM products LIMIT 5;
"
# Should show values like: "image1.jpg,image2.jpg"

# Check if files exist
ls -la backend/uploads/
# Should show: image1.jpg, image2.jpg, etc.

# If files missing, re-upload products
```

### Issue: Similar Products Not Showing
**Cause**: subcategory_id mismatch or status not 'approved'

**Fix**:
```bash
# Check products have correct subcategory_id
mysql -u root -p meesho_db -e "
SELECT product_name, subcategory_id, status FROM products LIMIT 5;
"

# Check similar products endpoint
curl http://localhost:5000/api/products/similar/1
# Should return array of products from subcategory 1 with status='approved'
```

---

## Summary of Changes

| File | Change | Impact |
|------|--------|--------|
| productController.js | Fixed column names & INSERT | Variants now store correctly |
| product/[id]/page.tsx | Map v.image_url correctly | Images now display |
| featured-sections.tsx | Use image_url (singular) | Home page shows images |
| admin/products/page.tsx | Use image_url | Admin can see images |
| category/[slug]/page.tsx | Use image_url | Category pages show images |
| product-card.tsx | Use image_url | Cards display images |
| Database schema | Requires fresh setup | All data loads correctly |

---

## Next Steps

1. ✅ Backend code updated → Ready
2. ✅ Frontend code updated → Ready
3. ⏳ **Database schema** → You need to recreate or alter tables
4. ⏳ **Restart servers** → After database is fixed
5. ⏳ **Test complete flow** → Follow testing steps above

**Most Important**: Make sure your database matches the schema in this guide. If unsure, drop and recreate from dbsql.txt file.

