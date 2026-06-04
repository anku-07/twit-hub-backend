const app = require("./src/app");
const { port } = require("./src/config/env.config");
const connectDB = require("./src/db/db");

connectDB();

app.listen(port, () => {
  console.log(`Server is running on PORT ${port}`);
});
