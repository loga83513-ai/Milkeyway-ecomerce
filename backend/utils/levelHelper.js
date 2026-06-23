const db = require("../config/db");

/**
 * levelHelper - Creates UNILEVEL hierarchy records for referral chain using INTRO_ID only
 * UNILEVEL Concept: All downline members get commissions regardless of position
 * Uses intro_id chain to create levels (who introduced whom)
 * @param {string} introId - Reference ID of the person who introduced the new user
 * @param {string} newUserRef - Reference ID of the newly registered user
 * @returns {Promise<{success: boolean, levelsCreated: number, error: string|null}>}
 */
async function levelHelper(introId, newUserRef) {
  try {
    // ✅ Input Validation
    if (!introId) {
      console.warn("⚠️ levelHelper: introId is missing");
      return { success: false, levelsCreated: 0, error: "introId is required" };
    }

    if (!newUserRef) {
      console.warn("⚠️ levelHelper: newUserRef is missing");
      return { success: false, levelsCreated: 0, error: "newUserRef is required" };
    }

    // Prevent self-referencing
    if (introId === newUserRef) {
      console.warn("⚠️ levelHelper: Cannot create self-reference");
      return { success: false, levelsCreated: 0, error: "Self-reference not allowed" };
    }

    // Determine which ID to use for level creation
    let currentRef = introId; // Always use intro_id for level creation
    let level = 1;
    let levelsCreated = 0;
    const MAX_LEVELS = 10;

    console.log(`📍 UNILEVEL levelHelper START: newUserRef=${newUserRef}, introId=${introId}`);
    console.log(`📍 Using intro_id chain for unilevel level creation`);

    while (currentRef && level <= MAX_LEVELS) {
      try {
        // ✅ Verify user exists in database
        const [[checkUser]] = await db.query(
          `SELECT ref_id, intro_id FROM users WHERE ref_id = ? LIMIT 1`,
          [currentRef]
        );

        if (!checkUser) {
          console.warn(`⚠️ levelHelper: User not found for ref_id=${currentRef} at level ${level}`);
          break;
        }

        // ✅ Insert level record (INSERT IGNORE prevents duplicates)
        const [result] = await db.query(
          `INSERT IGNORE INTO user_levels (user_ref_id, parent_ref_id, level)
           VALUES (?, ?, ?)`,
          [newUserRef, currentRef, level]
        );

        if (result.affectedRows > 0) {
          levelsCreated++;
          console.log(`✅ Unilevel Level ${level} created: ${newUserRef} -> ${currentRef}`);
        }

        // 🛑 Stop if we reach root user (no further intro)
        if (!checkUser.intro_id) {
          console.log(`✅ Reached root user at level ${level}`);
          break;
        }

        // Move up to next level using intro_id
        currentRef = checkUser.intro_id;
        level++;

      } catch (innerErr) {
        console.error(`❌ Error processing level ${level}:`, innerErr.message);
        break;
      }
    }

    // Check if reached max levels
    if (level > MAX_LEVELS) {
      console.warn(`⚠️ levelHelper: Maximum levels (${MAX_LEVELS}) reached`);
    }

    console.log(`📍 UNILEVEL levelHelper END: Total levels created = ${levelsCreated}`);

    return {
      success: true,
      levelsCreated: levelsCreated,
      error: null
    };

  } catch (err) {
    console.error("❌ UNILEVEL LEVEL ERROR:", err.message);
    console.error(err.stack);

    return {
      success: false,
      levelsCreated: 0,
      error: err.message
    };
  }
}


module.exports = levelHelper;