import { signToken } from "../config/jwt.js";
import User from "../models/User.js";
import Session from "../models/session.js";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export const registerService = async (email, password) => {
  
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

// tạo user mới
  const user = new User({ email, password: hashedPassword });
  await user.save();

  return { email: user.email, id: user._id };
};

export const loginService = async (email, password, cookies, userAgent, ip) => {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid password");

    const accessToken = signToken({ id: user._id }, "15m");

    let refreshToken;
    if (!cookies.refreshToken) {
        refreshToken = signToken({ id: user._id }, "7d");

        await Session.create({
            userId: user._id,
            refreshToken,
            device: userAgent,
            ip,
            expiresAt: new Date(Date.now() + 7*24*60*60*1000)
        });
    }

    return { accessToken, refreshToken };
};

export const logoutService = async (cookies) => {
    const refreshToken = cookies.refreshToken;
    if (!refreshToken) {
        throw new Error("No refresh token provided");
    }
    await Session.findOneAndDelete({ refreshToken });
    return "Logged out successfully";
};
export const forgotPasswordService = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
    const resetOTP = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOTP= resetOTP;
    user.resetOTPExpiry = Date.now() + 15 * 60 * 1000; // Hết hạn sau 15 phút
    user.save();
    return resetOTP;
};
export const resetPasswordService = async (email, otp, newPassword) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  if (user.resetOTP !== otp || Date.now() > user.resetOTPExpiry) {
    throw new Error("Invalid or expired OTP");
  }

  // Hash new password
  const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);
  user.password = hashedPassword;
  user.resetOTP = undefined;
  user.resetOTPExpiry = undefined;
  await user.save();
}

