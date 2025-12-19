import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import postRoutes from "./routes/postRoutes.js";
import authRoutes from "./routes/authRoutes.js"; // ⬅️ NEW

dotenv.config();

console.log("✅ JWT_SECRET from .env:", process.env.JWT_SECRET);

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes); // ⬅️ NEW

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => console.error(err));
