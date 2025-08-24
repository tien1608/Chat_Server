import nodemailer from "nodemailer";

export const sendResetEmail = async (to, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Reset mật khẩu",
    text: `Mã reset mật khẩu của bạn là: ${otp}. Hết hạn sau 15 phút.`,
  });
};
