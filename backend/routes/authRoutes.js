const express = require("express");
const router = express.Router();

// Register
router.post("/register", (req, res) => {
  const { email, password } = req.body;

  console.log(email, password);

  res.json({
    message: "User Registered Successfully ✅",
    email: email,
  });
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log(email, password);

  res.json({
    message: "Login Successful ✅",
  });
});

module.exports = router;