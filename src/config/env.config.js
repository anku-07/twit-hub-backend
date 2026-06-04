const dotenv = require("dotenv");

dotenv.config();

if(!process.env.PORT){
  throw new Error("PORT is not defined in environment variables")
}
if(!process.env.MONGO_URI){
  throw new Error("MONGO_URI is not defined in environment variables")
}
if(!process.env.JWT_SECRET){
  throw new Error("JWT_SECRET is not defined in environment variables")
}

const env = {
  port: Number(process.env.PORT),
  mongoUri: process.env.MONGO_URI,
  jwtSecret:process.env.JWT_SECRET
};

module.exports = env;
