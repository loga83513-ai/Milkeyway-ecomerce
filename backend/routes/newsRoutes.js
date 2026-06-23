const express = require("express");
const router = express.Router();

const {
  createNews,
  getNews,
  updateNews,
  deleteNews
} = require("../controllers/newsController");

router.get("/news", getNews);
router.post("/news", createNews);
router.put("/news/:id", updateNews);
router.delete("/news/:id", deleteNews);

module.exports = router;