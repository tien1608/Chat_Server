import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./src/routes/authRoutes.js";
import dotenv from "dotenv";



dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Kết nối DB & chạy server
mongoose.connect(process.env.DB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => console.log(`Server chạy tại http://localhost:${process.env.PORT}`));

  })
  .catch(err => console.error(err));
