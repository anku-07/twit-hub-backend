const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const env = require("../config/env.config");

// register user
const registerUser = async (req, res) => {
  try {
    const { name, username, email, password, phone } = req.body;

    console.log(req.body)

    if (!name || !username || !email || !password || !phone) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email }],
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      // if (existingUser.username === username) {
      //   return res.status(400).json({
      //     message: "Username already taken",
      //   });
      // }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone,
      username,
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
      },
      env.jwtSecret,
      {
        expiresIn: "1d",
      },
    );

    res.status(201).json({
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone:user.phone
      },
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// login user
const loginUser = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (!existingUser) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        id: existingUser._id,
      },
      env.jwtSecret,
      {
        expiresIn: "1d",
      },
    );

    res.status(200).json({
      message: "Login successful",
      data: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// logout user
const logoutUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    jwt.verify(token, env.jwtSecret);

    res.status(200).json({
      message: "Logout successful",
      instruction: "Remove token from client storage",
    });
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
};

module.exports = { registerUser, loginUser, logoutUser };
