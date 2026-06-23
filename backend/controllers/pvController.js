// ✅ PV DISTRIBUTION FUNCTION
const distributePV = async (connection, buyerId, pv, category_id) => {
  try {
    console.log("🔥 distributePV STARTED");
    // 🎯 STEP 1: Decide table & columns
    let table, leftCol, rightCol, totalLeftCol, totalRightCol;

    if (category_id == 7) {
      // 🔴 ACTIVATION
      table = "activation_pv_count";
      leftCol = "AL";
      rightCol = "AR";
      totalLeftCol = "TAL";
      totalRightCol = "TAR";
    } else {
      // 🟢 PURCHASE
      table = "purchase_pv_count";
      leftCol = "PL";
      rightCol = "PR";
      totalLeftCol = "TLP";
      totalRightCol = "TRP";
    }

    // 🎯 STEP 2: Get Buyer
    let [[currentUser]] = await connection.query(
      `SELECT id, ref_id, placement_id, position
       FROM users 
       WHERE id = ?`,
      [buyerId],
    );

    if (!currentUser) {
      console.log("❌ Buyer not found");
      return;
    }

    // 🔁 STEP 3: Traverse INTRO TREE
    while (currentUser && currentUser.placement_id) {
      console.log("➡️ Current User:", currentUser.ref_id);

      // 🔼 Get Parent using intro_id
      const [[parentUser]] = await connection.query(
  `SELECT id, ref_id, placement_id, position
   FROM users 
   WHERE ref_id = ? 
   LIMIT 1`,
  [currentUser.placement_id],
);

      if (!parentUser) {
        console.log("❌ Parent not found for:", currentUser.intro_id);
        break;
      }

      const parentId = parentUser.id;

      // 🎯 STEP 4: Get Position (L / R)
      const position = String(currentUser.position || "")
        .toUpperCase()
        .startsWith("L")
        ? "L"
        : "R";

      console.log(
        `📌 Adding PV to Parent (${parentUser.ref_id}) on ${position} side`,
      );

      // 🎯 STEP 5: Insert / Update PV
      if (position === "L") {
        await connection.query(
          `
          INSERT INTO ${table} (user_id, ${leftCol}, ${totalLeftCol})
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            ${leftCol} = ${leftCol} + VALUES(${leftCol}),
            ${totalLeftCol} = ${totalLeftCol} + VALUES(${totalLeftCol})
        `,
          [parentId, pv, pv],
        );
      } else {
        await connection.query(
          `
          INSERT INTO ${table} (user_id, ${rightCol}, ${totalRightCol})
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE
            ${rightCol} = ${rightCol} + VALUES(${rightCol}),
            ${totalRightCol} = ${totalRightCol} + VALUES(${totalRightCol})
        `,
          [parentId, pv, pv],
        );
      }

      // 🔁 Move to next level (parent becomes current)
      currentUser = parentUser;
    }

    console.log("✅ PV Distribution Completed");
  } catch (error) {
    console.error("❌ PV Distribution Error:", error);
  }
};
module.exports = {
  distributePV,
};
