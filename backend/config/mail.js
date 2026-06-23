const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ushaselvi6103@gmail.com",        // 👉 your Gmail
    pass: "wbhpswwutenbkwly",          // 👉 app password (Step 1)
  },
});

module.exports = transporter;