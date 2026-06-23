const transporter = require("../config/mail");

// ✅ GENERAL MAIL FUNCTION
const sendMail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: '"MilkyWay" <ushaselvi6103@gmail.com>',
      to,
      subject,
      html,
    });

    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email error:", error);
  }
};

// ✅ OTP MAIL
const sendOTP = async (to, otp, username) => {
  try {
    await transporter.sendMail({
      from: '"MilkyWay" <ushaselvi6103@gmail.com>',
      to,
      subject: "Password Reset OTP",
      html: `
        <h3>Hello ${username}</h3>
        <p>Your OTP is:</p>
        <h2>${otp}</h2>
        <p>Valid for 5 minutes</p>
      `,
    });

    console.log("✅ OTP Email sent to:", to);

  } catch (error) {
    console.error("❌ OTP Mail Error:", error);
  }
};

// ✅ PASSWORD MAIL
const sendPasswordMail = async (to, username, password) => {
  await transporter.sendMail({
    from: '"MilkyWay" <ushaselvi6103@gmail.com>',
    to,
    subject: "Your New Password",
    html: `
      <h2>Password Reset Successful</h2>
      <p>Hello <b>${username}</b>,</p>
      <p>Your new login details:</p>
      <p><b>Username:</b> ${username}</p>
      <p><b>Password:</b> ${password}</p>
    `,
  });
};

// ✅ EXPORT EVERYTHING PROPERLY
module.exports = {
  sendMail,
  sendOTP,
  sendPasswordMail
};