const db = require("../config/db");

const createUser = (user, callback) => {
  const query = `
    INSERT INTO users (username, phone, email, password, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  db.query(
    query,
    [user.username, user.email, user.password, user.phone, user.ref_id],
    (err, result) => {
      if (err) {
        console.error("INSERT ERROR:", err); // 🔥 MUST
        return callback(err);
      }

      console.log("DB INSERT SUCCESS:", result);
      callback(null, result);
    }
  );
};

const findUserByEmail = (email, callback) => {
  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], callback);
};

module.exports = {
  createUser,
  findUserByEmail
};