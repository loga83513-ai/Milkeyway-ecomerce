const db = require("../config/db");

const createSeller = (seller, callback) => {
  const query = `
    INSERT INTO sellers 
    (name, email, password, company_name, phone, shopName, products, revenue, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  db.query(query, [
    seller.name,
    seller.email,
    seller.password,
    seller.company_name,
    seller.phone,
    seller.shopName,
    0,
    0
  ], callback);
};

const findSellerByEmail = (email, callback) => {
  const query = "SELECT * FROM sellers WHERE email = ?";
  db.query(query, [email], callback);
};

module.exports = {
  createSeller,
  findSellerByEmail
};