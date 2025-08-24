import { signToken, verifyToken } from "../config/jwt.js";
import User from "../models/User.js"
import bcrypt from "bcryptjs";

export const registerService = async ({email,password}) => {
  // check if user already exists
    const existingUser = await User.findOne({ email });
    //console.log(existingUser);
    if (existingUser) {
        throw new Error("User already exists");
    }
    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create new user
    const user = new User({ email, password: hashedPassword });
    await user.save();
    return user;
}

export const loginService = async ({email, password}) => {
    // find user by email
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error("User not found");
    }
    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid password");
    }
    const accessToken = signToken({ id: user._id }, "15min");
    const refreshToken = signToken({ id: user._id }, "7d");
    
    return { accessToken, refreshToken };

}
