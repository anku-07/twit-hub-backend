const jwt = require("jsonwebtoken");
const env = require("../config/env.config");
const userModel = require("../models/user.model");
const postModel = require("../models/post.model");

// Get my profile
const getMyProfile = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const user = await userModel.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
};

// Update my profile
const updateProfile = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const { name, username, bio, city, avatar, coverImage } = req.body;

    const updatedUser = await userModel
      .findByIdAndUpdate(
        decoded.id,
        {
          name,
          username,
          bio,
          city,
          avatar,
          coverImage,
        },
        {
          new: true,
        },
      )
      .select("-password");

    res.status(200).json({
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

// Get User Profile

const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    console.log("user details", user);

    const userPosts = await postModel
      .find({
        author: userId,
      })
      .populate("author", "name username avatar")
      .sort({ createdAt: -1 });


    res.status(200).json({
      message: "user data fetched successfully",
      data: {
        user,
        posts: userPosts,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error,
    });
  }
};

module.exports = { getMyProfile, updateProfile, getUserProfile };
