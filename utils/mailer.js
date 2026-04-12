const nodemailer = require("nodemailer");
require("dotenv").config();

const emailUser = String(process.env.EMAIL_USER || "").trim();
const emailPass = String(process.env.EMAIL_PASS || "").replace(/\s+/g, "");

const hasMailCredentials =
  Boolean(emailUser) &&
  Boolean(emailPass);

const createTransporter = () =>
  nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    pool: true,
    maxConnections: 3,
    maxMessages: 50,
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    tls: {
      servername: "smtp.gmail.com",
    },
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

let transporter = createTransporter();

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
