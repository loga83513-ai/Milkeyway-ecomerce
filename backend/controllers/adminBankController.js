const db = require("../config/db");

// 🔥 GET
exports.getAdminBank = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM admin_bank LIMIT 1");

    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// 🔥 SAVE + IMAGE
exports.saveAdminBank = async (req, res) => {
  try {
    const {
  account_no,
  holder_name,
  bank_name,
  branch_name,
  ifsc_code,
  hit_value,

  paytm_upi,
  paytm_mobile,

  gpay_upi,
  gpay_mobile,

  phonepe_upi,
  phonepe_mobile
} = req.body;
    // 🔴 MULTIPLE FILES SUPPORT
    const files = req.files || {};

    const paytm_qr = files.paytm_qr?.[0]?.filename || null;
    const gpay_qr = files.gpay_qr?.[0]?.filename || null;
    const phonepe_qr = files.phonepe_qr?.[0]?.filename || null;

    const [rows] = await db.query("SELECT * FROM admin_bank LIMIT 1");

    if (rows.length === 0) {
      await db.query(
        `INSERT INTO admin_bank 
        (account_no, holder_name, bank_name, branch_name, ifsc_code, hit_value,
         paytm_upi, paytm_mobile, paytm_qr,
         gpay_upi, gpay_mobile, gpay_qr,
         phonepe_upi, phonepe_mobile, phonepe_qr)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          account_no,
          holder_name,
          bank_name,
          branch_name,
          ifsc_code,
          hit_value || 1,

          paytm_upi,
          paytm_mobile,
          paytm_qr,

          gpay_upi,
          gpay_mobile,
          gpay_qr,

          phonepe_upi,
          phonepe_mobile,
          phonepe_qr,
        ]
      );
    } else {
      await db.query(
        `UPDATE admin_bank SET 
          account_no=?,
          holder_name=?,
          bank_name=?,
          branch_name=?,
          ifsc_code=?,
          hit_value=?,

          paytm_upi=?,
          paytm_mobile=?,
          paytm_qr = IFNULL(?, paytm_qr),

          gpay_upi=?,
          gpay_mobile=?,
          gpay_qr = IFNULL(?, gpay_qr),

          phonepe_upi=?,
          phonepe_mobile=?,
          phonepe_qr = IFNULL(?, phonepe_qr)

        WHERE id = 1`,
        [
          account_no,
          holder_name,
          bank_name,
          branch_name,
          ifsc_code,
          hit_value || 1,

          paytm_upi,
          paytm_mobile,
          paytm_qr,

          gpay_upi,
          gpay_mobile,
          gpay_qr,

          phonepe_upi,
          phonepe_mobile,
          phonepe_qr,
        ]
      );
    }

    res.json({ message: "Saved Successfully ✅" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server Error" });
  }
};