import { registerService, loginService, logoutService, forgotPasswordService} from "../services/authService.js";
import { sendResetEmail } from "../config/mailer.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user_email = await registerService(email, password);
    //console.log(user);
    res.status(201).json({ message: "User registered successfully" , user: user_email});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Gọi service
    const { accessToken, refreshToken } = await loginService(
      email,
      password,
      req.cookies,
      req.headers["user-agent"],
      req.ip
    );

    // Nếu service trả về refreshToken mới => set cookie
    if (refreshToken) {
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,                      // JS frontend không đọc được
        secure: process.env.NODE_ENV === "production", // chỉ HTTPS production
        sameSite: "strict",                  // chống CSRF
        maxAge: 7 * 24 * 60 * 60 * 1000      // 7 ngày
      });
    }

    // Trả access token cho client
    res.status(200).json({
      message: "Login successful",
      accessToken
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    //console.log(req.cookies);
    const message = await logoutService(req.cookies);
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });
    res.status(200).json({ message });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    // Gọi service
    const resetOTP = await forgotPasswordService(email);
    //mailer
    await sendResetEmail(email, resetOTP);
    res.status(200).json({ message: "Mã reset mật khẩu đã được gửi đến email của bạn." });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    // Gọi service
    await resetPasswordService(email, otp, newPassword);
    res.status(200).json({ message: "Mật khẩu đã được đặt lại thành công." });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}