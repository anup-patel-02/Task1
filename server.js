require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/Task.routes");
const logger = require("./middlewares/logger");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.json());
app.use(logger);

// Home Route
app.get("/", (req, res) => {
  res.send("Task API Running");
});

// Task Routes
app.use("/api/tasks", taskRoutes);

// Error Handler Middleware
app.use(logger);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});