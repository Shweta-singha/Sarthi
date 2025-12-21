const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path"); 
const connectDB = require("./config/db");

// 1. Load environment variables
dotenv.config();

// 2. Connect to MongoDB
connectDB();

const app = express();

// 3. Middleware
app.use(cors());
app.use(express.json());

// --- PIPELINE LOGIC: SERVING FRONTEND ---

const __dirname1 = path.resolve();

if (process.env.NODE_ENV === "production") {
  // Set the static folder to the frontend's build directory
  app.use(express.static(path.join(__dirname1, "/frontend/dist")));

  // FIXED: Changed "*" to "*all" to satisfy Express 5 wildcard requirements
  app.get("*all", (req, res) => {
    res.sendFile(path.resolve(__dirname1, "frontend", "dist", "index.html"));
  });
} else {
  // If in development mode
  app.get("/", (req, res) => {
    res.send("API is running in Development mode... 🚀");
  });
}

// ---------------------------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});