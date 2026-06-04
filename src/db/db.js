const mongoose = require("mongoose");

const { mongoUri } = require("../config/env.config");

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("mongodb is connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB
