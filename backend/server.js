// server.js
console.log("Starting ShopHub server...");

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
console.log("Middlewares loaded...");

// ✅ Routes
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const sellerRoutes = require("./routes/sellerRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const adminRoutes = require("./routes/adminRoutes");
const bankRoutes =require("./routes/bankRoutes")
const addressRoutes = require("./routes/addressRoutes");
const upiRoutes = require("./routes/upiRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const fundRoutes = require("./routes/fundRequestRoutes");
const genealogyRoutes = require("./routes/genealogyRoutes");
const teamRoutes = require("./routes/myteamRoutes");
const walletRoutes = require("./routes/walletRoutes");
const pairRoutes = require("./routes/pairRoutes");
const userPayoutRoutes = require("./routes/userpayoutRoutes");
const userWalletRoutes = require("./routes/userWalletRoutes");
const withdrawRoutes = require("./routes/withdrawRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const newsRoutes = require("./routes/newsRoutes");


console.log("Routes loaded...");

// ✅ Use Routes
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sellers", sellerRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bank", bankRoutes);

app.use("/uploads", express.static("uploads"));
app.use("/api/upi", upiRoutes);

app.use("/api/transaction", transactionRoutes);

app.use("/api/address", addressRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/fund", fundRoutes);

app.use("/api/genealogy", genealogyRoutes);
app.use("/api", teamRoutes);
app.use("/api/fund-request", require("./routes/fundRequestRoutes"));
app.use("/api/wallet", walletRoutes);
app.use("/api/pairs", pairRoutes);

app.use("/api/user/payout", userPayoutRoutes);
app.use("/api/user/wallet", userWalletRoutes);
app.use("/api/withdraw", withdrawRoutes);
app.use("/api", newsRoutes);


// ✅ Test route
app.get("/", (req, res) => {
  res.send("ShopHub Backend Running 🚀");
});
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT ERROR:", err);
});

// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} 🚀`);
});