const db = require("../config/db");

// ✅ CREATE TICKET
exports.createTicket = async (req, res) => {
  try {
    const { user_id, subject, message } = req.body;

    if (!user_id || !subject || !message) {
      return res.status(400).json({ error: "All fields required" });
    }

    const file = req.file ? req.file.filename : null;

    // ✅ 1. CREATE TICKET
    const [result] = await db.query(
      `INSERT INTO tickets (user_id, subject, message, file_url, status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [user_id, subject, message, file]
    );

    const ticketId = result.insertId;

    // ✅ 2. SAVE FIRST MESSAGE (VERY IMPORTANT)
    await db.query(
      `INSERT INTO ticket_replies (ticket_id, message, sender)
       VALUES (?, ?, 'user')`,
      [ticketId, message]
    );

    res.json({ message: "Ticket created successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ USER TICKETS
exports.getUserTickets = async (req, res) => {
  const { userId } = req.params;

  const [rows] = await db.query(
    "SELECT * FROM tickets WHERE user_id = ? ORDER BY id DESC",
    [userId]
  );

  res.json({ data: rows });
};

// ✅ ADMIN ALL
exports.getAllTickets = async (req, res) => {
  const [rows] = await db.query(`
    SELECT t.*, u.id as user_id
    FROM tickets t
    JOIN users u ON t.user_id = u.id
    ORDER BY t.created_at DESC
  `);

  res.json({ data: rows });
};

// ✅ GET CHAT
exports.getChat = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const [rows] = await db.query(
      `SELECT * FROM ticket_replies 
       WHERE ticket_id = ? 
       ORDER BY created_at ASC`,
      [ticketId]
    );

    res.json({ data: rows });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Fetch chat failed" });
  }
};

// ✅ SEND MESSAGE (COMMON)
exports.sendMessage = async (req, res) => {
  try {
    const { ticket_id, message, sender } = req.body;

    if (!message || !sender) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    // ✅ SAVE MESSAGE
    await db.query(
      "INSERT INTO ticket_replies (ticket_id, message, sender) VALUES (?, ?, ?)",
      [ticket_id, message, sender]
    );

    // ✅ STATUS LOGIC
    let status = "";

    if (sender === "admin") {
      status = "processing";
    } else if (sender === "user") {
      status = "customer reply";
    }

    await db.query(
      `UPDATE tickets 
       SET status = ?, last_reply_at = NOW()
       WHERE id = ?`,
      [status, ticket_id]
    );

    res.json({ message: "Message sent" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Send failed" });
  }
};

// ✅ UPDATE STATUS (ADMIN)
exports.updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    let query = "";
    let values = [];

    if (status === "completed") {
      query = `
        UPDATE tickets 
        SET status = ?, approve_date = NOW()
        WHERE id = ?
      `;
      values = [status, id];
    } else {
      query = `
        UPDATE tickets 
        SET status = ?
        WHERE id = ?
      `;
      values = [status, id];
    }

    await db.query(query, values);

    res.json({ message: "Status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};