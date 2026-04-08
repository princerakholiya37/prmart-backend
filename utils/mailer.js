const nodemailer = require("nodemailer");

require("dotenv").config({ quiet: true });

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    console.log("Mail error:", error);
    return;
  }

  console.log("Mail server ready");
});

module.exports = transporter;
