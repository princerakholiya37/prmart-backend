const nodemailer = require("nodemailer");

require("dotenv").config({ quiet: true });

const hasMailCredentials =
  Boolean(process.env.EMAIL_USER) && Boolean(process.env.EMAIL_PASS);

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

if (!hasMailCredentials) {
  console.log("Mail error: EMAIL_USER or EMAIL_PASS is missing in Backend/.env");
} else {
  transporter.verify((error) => {
    if (error) {
      console.log("Mail error:", error);
      return;
    }

    console.log("Mail server ready");
  });
}

module.exports = transporter;
