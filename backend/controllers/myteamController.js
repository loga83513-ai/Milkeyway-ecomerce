const db = require("../config/db");

exports.getMyTeam = async (req, res) => {
  try {
    const userId = req.params.userId;

    const levels = [];

    for (let i = 1; i <= 10; i++) {

      // LEFT COUNT
      const [left] = await db.query(
        `SELECT COUNT(*) as count FROM user_levels 
         WHERE parent_ref_id = ? AND parent_position = 'L' AND level = ?`,
        [userId, i]
      );

      // RIGHT COUNT
      const [right] = await db.query(
        `SELECT COUNT(*) as count FROM user_levels 
         WHERE parent_ref_id = ? AND parent_position = 'R' AND level = ?`,
        [userId, i]
      );

      levels.push({
        level: i,
        left: left[0].count,
        right: right[0].count,
      });
    }

    res.json({ data: levels });

  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};