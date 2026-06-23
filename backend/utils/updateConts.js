const db = require("../config/db");

const updateCounts = (intro_id, position) => {
  if (!intro_id) return;

  // 🔍 find parent
  db.query("SELECT * FROM users WHERE ref_id = ?", [intro_id], (err, res) => {
    if (err || res.length === 0) return;

    const parent = res[0];

    // ✅ update current parent
    const field = position === "L" ? "left_count" : "right_count";

    db.query(
      `UPDATE users SET ${field} = ${field} + 1 WHERE ref_id = ?`,
      [intro_id]
    );

    // 🔥 recursive call (go up)
    if (parent.intro_id) {
      updateCounts(parent.intro_id, position);
    }
  });
};

module.exports = updateCounts;