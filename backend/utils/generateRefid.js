module.exports = async (db) => {
  try {
    // ✅ GET PREFIX FROM SETTINGS
    const [result] = await db.query(
      "SELECT ref_prefix FROM settings WHERE id = 1"
    );

    const prefix = result[0]?.ref_prefix || "USR";

    let refId;
    let exists = true;

    // ✅ UNIQUE REF ID GENERATE
    while (exists) {
      const random = Math.floor(10000 + Math.random() * 90000);
      refId = prefix + random;

      const [rows] = await db.query(
        "SELECT id FROM users WHERE ref_id = ?",
        [refId]
      );

      if (rows.length === 0) {
        exists = false;
      }
    }

    return refId;

  } catch (err) {
    console.error("REF ID ERROR:", err);
    throw err;
  }
};