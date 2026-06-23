const express = require("express");
const router = express.Router();

const {
  getDirectUsers,
  getUserDetails
} = require("../controllers/genealogyController");

router.get("/direct/:userId", getDirectUsers);
router.get("/user/:userId", getUserDetails);

module.exports = router;