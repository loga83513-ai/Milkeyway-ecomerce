const express = require("express");
const router = express.Router();
const { getMyTeam } = require("../controllers/myteamController");

router.get("/my-team/:userId", getMyTeam);

module.exports = router;