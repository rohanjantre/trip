require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// database
connectDB();



// server
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});