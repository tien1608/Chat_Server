import { registerService, loginService } from "../services/authService.js";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    const user = await registerService({ email, password });
    //console.log(user);
    res.status(201).json({ message: "User registered successfully", email });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);

    // gọi service xử lý đăng nhập
    const { accessToken, refreshToken } = await loginService({ email, password });

    // Gửi refresh token vào cookie HttpOnly
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,       // chặn JS truy cập
      secure: process.env.NODE_ENV === "production", // chỉ gửi qua https ở production
      sameSite: "strict",   // chống CSRF
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 ngày
    });

    // Gửi access token cho client (lưu ở memory client app)
    res.status(200).json({ accessToken });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  })
  res.status(200).json({ message: "Logged out successfully" });
}
