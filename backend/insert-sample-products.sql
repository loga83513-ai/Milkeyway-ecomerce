-- Insert Sample Products for Testing
-- ✅ Men's Category (category_id = 3)

INSERT INTO products (seller_id, product_name, description, price, stock, category_id, subcategory_id, image_urls, status) VALUES
(1, 'Blue Cotton T-Shirt', 'Premium cotton t-shirt comfortable and breathable', 299.00, 50, 3, 1, 'tshirt1.jpg', 'approved'),
(1, 'White Casual T-Shirt', 'Classic white t-shirt perfect for everyday wear', 249.00, 100, 3, 1, 'tshirt2.jpg', 'approved'),
(1, 'Black Formal Shirt', 'Black formal shirt suitable for office wear', 899.00, 30, 3, 2, 'shirt1.jpg', 'approved'),
(1, 'Blue Denim Jeans', 'Comfortable blue denim jeans with good fit', 799.00, 75, 3, 3, 'jeans1.jpg', 'approved'),
(1, 'Black Formal Trousers', 'Premium black formal trousers for office', 1299.00, 40, 3, 4, 'trousers1.jpg', 'approved'),
(1, 'Yellow Kurta Ethnic Wear', 'Traditional yellow kurta perfect for festivals', 599.00, 25, 3, 5, 'kurta1.jpg', 'approved');

-- Women's Ethnic (category_id = 1)
INSERT INTO products (seller_id, product_name, description, price, stock, category_id, subcategory_id, image_urls, status) VALUES
(1, 'Red Silk Saree', 'Elegant red silk saree with golden border', 1999.00, 15, 1, 1, 'saree1.jpg', 'approved'),
(1, 'Blue Cotton Kurti', 'Comfortable blue cotton kurti for daily wear', 499.00, 60, 1, 2, 'kurti1.jpg', 'approved'),
(1, 'Pink Kurta Set', 'Beautiful pink kurta set with dupatta', 799.00, 35, 1, 3, 'kurtaset1.jpg', 'approved');

-- Electronics (category_id = 9)
INSERT INTO products (seller_id, product_name, description, price, stock, category_id, subcategory_id, image_urls, status) VALUES
(1, 'iPhone 15 Pro', 'Latest iPhone with advanced features', 79999.00, 20, 9, 1, 'iphone.jpg', 'approved'),
(1, 'Samsung Galaxy S24', 'Premium Samsung smartphone', 69999.00, 18, 9, 1, 'samsung.jpg', 'approved'),
(1, 'Wireless Earbuds Pro', 'High quality wireless earbuds with noise cancellation', 5999.00, 100, 9, 2, 'earbuds.jpg', 'approved'),
(1, 'Dell Laptop XPS 13', 'Ultra-thin laptop for professionals', 99999.00, 10, 9, 3, 'laptop.jpg', 'approved');

-- Home and Kitchen (category_id = 5)
INSERT INTO products (seller_id, product_name, description, price, stock, category_id, subcategory_id, image_urls, status) VALUES
(1, 'Stainless Steel Cookware Set', 'Durable cookware set for kitchen', 3499.00, 25, 5, 1, 'cookware.jpg', 'approved'),
(1, 'Home Decor Gift Set', 'Beautiful home decoration items', 1299.00, 40, 5, 2, 'decor.jpg', 'approved'),
(1, 'Cotton Bed Sheet Set', 'Soft 100% cotton bed sheets', 999.00, 50, 5, 3, 'bedsheet.jpg', 'approved');

SELECT COUNT(*) as total_products FROM products WHERE status = 'approved';
