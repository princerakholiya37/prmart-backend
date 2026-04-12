const nodemailer = require("nodemailer");
require("dotenv").config();

const emailUser = String(process.env.EMAIL_USER || "").trim();
const emailPass = String(process.env.EMAIL_PASS || "").replace(/\s+/g, "");

const hasMailCredentials =
  Boolean(emailUser) &&
  Boolean(emailPass);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});

const isRetryableMailError = (error) =>
  ["ECONNECTION", "ETIMEDOUT", "ESOCKET"].includes(error?.code);

const sendMail = async (mailOptions) => {
  try {
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    if (!isRetryableMailError(error)) {
      throw error;
    }

    transporter.close();
    transporter = createTransporter();
    return transporter.sendMail(mailOptions);
  }
};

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

module.exports = {
  sendMail,
  emailUser,
};
