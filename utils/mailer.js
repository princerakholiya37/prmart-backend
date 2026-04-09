const nodemailer = require("nodemailer");
require("dotenv").config();

const hasMailCredentials =
  Boolean(process.env.EMAIL_USER) &&
  Boolean(process.env.EMAIL_PASS);

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

if (!hasMailCredentials) {
  console.log("Mail error: EMAIL_USER or EMAIL_PASS missing");
} else {
  transporter.verify((error, success) => {
    if (error) {
      console.log("Mail error:", error);
    } else {
      console.log("Mail server ready");
    }
  });
}

module.exports = transporter;