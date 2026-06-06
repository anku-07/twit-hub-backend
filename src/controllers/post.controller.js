const jwt = require("jsonwebtoken");
const env = require("../config/env.config");
const postModel = require("../models/post.model");
const userModel = require("../models/user.model");

// Get All Posts
const getAllPosts = async (req, res) => {
  try {
    const allPosts = await postModel
      .find()
      .populate("author", "name username avatar")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All Post fetched succesfully",
      allPosts,
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
};

// Create New Post
const createPost = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Content is required",
      });
    }

    const newPost = await postModel.create({
      content: content.trim(),
      author: decoded.id,
    });

    return res.status(201).json({
      message: "Create post successfully",
      data: newPost,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

//Get My Posts
const getMyPosts = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    const decoded = jwt.verify(token, env.jwtSecret);
    console.log("my posts", decoded);
    const posts = await postModel
      .find({ author: decoded.id })
      .populate("author", "name username avatar")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "My posts fetched successfully",
      data: posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: error,
    });
  }
};

// get by id
const updatePost = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Content is required",
      });
    }

    const post = await postModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.author.toString() !== decoded.id) {
      return res.status(403).json({
        message: "You can update only your own post",
      });
    }

    const updatedPost = await postModel.findByIdAndUpdate(
      req.params.id,
      {
        content: content.trim(),
      },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: "Post updated successfully",
      data: updatedPost,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

// toggle like

const toggleLike = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const post = await postModel.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const alreadyLiked = post.likes.some((id) => id.toString() === decoded.id);

    if (alreadyLiked) {
      post.likes.pull(decoded.id);
    } else {
      post.likes.push(decoded.id);
    }

    await post.save();

    return res.status(200).json({
      message: alreadyLiked
        ? "Post unliked successfully"
        : "Post liked successfully",
      likesCount: post.likes.length,
    });
  } catch (error) {
    return res.status(500).json({
      message: error,
    });
  }
};

module.exports = {
  getAllPosts,
  createPost,
  updatePost,
  getMyPosts,
  toggleLike,
};
