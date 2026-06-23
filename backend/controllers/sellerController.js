const db = require("../config/db")
const bcrypt = require("bcrypt")

// ✅ REGISTER SELLER
exports.registerSeller = async (req, res) => {
  try {
    const { name, email, password, company_name, phone, shopName } = req.body;

    if (!name || !email || !password || !company_name || !phone || !shopName) {
      return res.status(400).json({ message: "All fields required ❌" });
    }

    const [existing] = await db.query(
      "SELECT * FROM sellers WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Seller already exists ❌" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO sellers 
      (name, email, password, company_name, phone, shop_name, products, revenue, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [name, email, hashedPassword, company_name, phone, shopName, 0, 0, "pending"]
    );

    return res.json({
      message: "Seller registered successfully ✅"
    });

  } catch (err) {
    console.error("❌ Register Error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};

// ✅ LOGIN SELLER
exports.loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("🔐 Login attempt:", email);

    if (!email || !password) {
      return res.status(400).json({ message: "Enter email & password ❌" });
    }

    // ✅ GET SELLER
    const [result] = await db.query(
      "SELECT * FROM sellers WHERE email = ?",
      [email]
    );

    if (result.length === 0) {
      return res.status(400).json({ message: "Seller not found ❌" });
    }

    const seller = result[0];

    // 🔐 PASSWORD CHECK
    const isMatch = await bcrypt.compare(password, seller.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password ❌" });
    }

    // 🔥 STATUS CHECK
    if (seller.status === "pending") {
      return res.status(403).json({ message: "Waiting for admin approval ⏳" });
    }

    if (seller.status === "blocked") {
      return res.status(403).json({ message: "Account blocked 🚫" });
    }

    // ✅ SUCCESS
    return res.json({
      message: "Login successful ✅",
      seller: {
        id: seller.id,
        name: seller.name,
        email: seller.email,
        company_name: seller.company_name,
        phone: seller.phone
      }
    });

  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};

// ✅ GET ALL SELLERS
exports.getAllSellers = async (req, res) => {
  try {
    console.log("📊 Fetching sellers...")

    const [result] = await db.query(
      "SELECT * FROM sellers ORDER BY created_at DESC"
    )

    res.json(result)

  } catch (err) {
    console.error("❌ Fetch Error:", err)
    res.status(500).json({ message: "Fetch failed ❌" })
  }
}

// ✅ UPDATE STATUS
exports.updateSellerStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    console.log("🔄 Updating seller:", id, status)

    await db.query(
      "UPDATE sellers SET status = ? WHERE id = ?",
      [status, id]
    )

    res.json({ message: "Status updated successfully ✅" })

  } catch (err) {
    console.error("❌ Update Error:", err)
    res.status(500).json({ message: "Update failed ❌" })
  }
}