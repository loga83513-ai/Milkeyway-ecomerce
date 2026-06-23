const express = require("express");
const router = express.Router();

const ticketController = require("../controllers/ticketController");

// USER
const upload = require("../middleware/upload");

router.post("/create", upload.single("file"), ticketController.createTicket);
router.get("/user/:userId", ticketController.getUserTickets);

// ADMIN
router.get("/admin/all", ticketController.getAllTickets);
router.put("/update/:id", ticketController.updateTicketStatus);



// CHAT
router.get("/chat/:ticketId", ticketController.getChat);
router.post("/chat/send", ticketController.sendMessage);


module.exports = router;