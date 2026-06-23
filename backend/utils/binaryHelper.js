const db = require("../config/db");

async function storeBinaryLevels(parentRef, newUserRef) {
  let current = parentRef;
  let level = 1;

  while (current && level <= 10) {
    await db.query(
      `INSERT INTO binary_levels (user_ref_id, parent_ref_id, level)
       VALUES (?, ?, ?)`,
      [newUserRef, current, level]
    );

    const [[row]] = await db.query(
      "SELECT placement_id FROM users WHERE ref_id = ?",
      [current]
    );

    if (!row || !row.placement_id) break;

    current = row.placement_id;
    level++;
  }
}

module.exports = storeBinaryLevels;