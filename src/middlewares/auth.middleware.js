const jwt = require("jsonwebtoken");

const env = require("../config/env.config");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
    next()
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};
