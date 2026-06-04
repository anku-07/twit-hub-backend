const jwt = require("jsonwebtoken");
const env = require("../config/env.config");
const userModel = require("../models/user.model");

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

const updateProfile = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    const { name, username, bio,city, avatar, coverImage } = req.body;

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

module.exports = { getMyProfile, updateProfile };
