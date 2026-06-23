const transporter = require("./mail");

transporter.sendMail({
  from: "ushaselvi6103@gmail.com",
  to: "ushaselvi729@gmail.com",
  subject: "Test Mail",
  text: "Mail working successfully 🚀",
})
.then(() => console.log("Mail Sent"))
.catch((err) => console.log(err));