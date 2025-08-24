import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendResetEmail = async (to, token) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Reset mật khẩu",
    text: `Mã reset mật khẩu của bạn là: ${token}. Hết hạn sau 15 phút.`,
  };

  await transporter.sendMail(mailOptions);
};
