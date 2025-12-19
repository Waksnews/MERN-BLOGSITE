import express from "express";
import Post from "../models/Post.js";
import  protect  from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   POST /api/posts
// @access  Private
router.post("/", protect, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Please provide title and content" });
    }

    const post = await Post.create({
      user: req.user._id,
      name: req.user.name,   // ✅ pull from logged-in user
      title,
      content,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
