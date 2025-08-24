import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    resetOTP: { type: String },
    resetOTPExpiry: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
