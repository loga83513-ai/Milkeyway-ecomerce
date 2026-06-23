const db = require("../config/db");

// =====================================================
// 🔥 FIND POSITION (DFS - your current logic)
// =====================================================
async function findPosition(startRef, position) {
  let currentRef = startRef;

  while (true) {
    const [rows] = await db.query(
      "SELECT ref_id FROM users WHERE placement_id = ? AND position = ?",
      [currentRef, position],
    );

    // ✅ empty spot
    if (rows.length === 0) {
      return currentRef;
    }

    // 🔽 go down
    currentRef = rows[0].ref_id;
  }
}

// =====================================================
// 🔥 UPDATE COUNTS (TOP வரை update ஆகும்)
// =====================================================
async function updateCountsAdvanced(parentRef, childPosition) {
  let currentRef = parentRef;
  let currentPosition = childPosition;

  while (currentRef) {
    const column = currentPosition === "L" ? "left_count" : "right_count";

    // ✅ UPDATE COUNTS
    await db.query(
      `UPDATE users 
       SET ${column} = ${column} + 1,
           tot_count = tot_count + 1
       WHERE ref_id = ?`,
      [currentRef],
    );

    // 🔼 MOVE USING INTRO TREE
    const [rows] = await db.query(
      "SELECT intro_id, intro_position FROM users WHERE ref_id = ?",
      [currentRef],
    );

    if (!rows.length) break;

    const parent = rows[0].intro_id;

    // 🔥 SAFETY FIX (IMPORTANT)
    const myPosition = rows[0].intro_position || currentPosition;

    if (!parent) break;

    currentRef = parent;
    currentPosition = myPosition;
  }
}
//====================================================
// 🔥 UPDATE ACTIVE + TOTAL COUNTS (ORDER CONFIRMED)
// =====================================================
async function activateUser(userRef) {
  // 1. update status
  await db.query(
    "UPDATE users SET status = 'active' WHERE ref_id = ?",
    [userRef]
  );

  // 2. get user details
  const [rows] = await db.query(
    "SELECT placement_id, position FROM users WHERE ref_id = ?",
    [userRef]
  );

  if (!rows.length) return;

  const parentRef = rows[0].placement_id;
  const position = rows[0].position;

  // 3. update active counts
  if (parentRef && (position === "L" || position === "R")) {
    await updateActiveCounts(parentRef, position);
  }
}
async function updateActiveCounts(parentRef, childPosition) {
  let currentRef = parentRef;
  let currentPosition = childPosition;

  while (currentRef) {
    const column = currentPosition === "L" ? "active_left" : "active_right";

    // ✅ UPDATE ACTIVE + TOTAL
    await db.query(
      `UPDATE users 
       SET ${column} = ${column} + 1,
           total = total + 1
       WHERE ref_id = ?`,
      [currentRef],
    );

    // 🔼 MOVE USING INTRO TREE
    const [rows] = await db.query(
      "SELECT placement_id, position FROM users WHERE ref_id = ?",
      [currentRef],
    );
    if (!rows.length) break;

    const parent = rows[0].placement_id;
    const myPosition = rows[0].position;

    if (!parent) break;

    currentRef = parent;
    currentPosition = myPosition;
  }
}

async function updateActiveTotal(userRef) {
  let currentRef = userRef;

  while (true) {
    // 🔼 get parent (intro)
    const [rows] = await db.query(
      "SELECT intro_id FROM users WHERE ref_id = ?",
      [currentRef]
    );

    if (!rows.length) break;

    const parent = rows[0].intro_id;

    if (!parent) break;

    // 🔥 increment only parent
    await db.query(
      `UPDATE users 
       SET active_total = active_total + 1
       WHERE ref_id = ?`,
      [parent]
    );

    // 🔼 move up
    currentRef = parent;
  }
}
module.exports = { findPosition, updateCountsAdvanced, updateActiveCounts,updateActiveTotal};
