require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const connectDB = require("./db");
const AppError = require("./utils/AppError");
const menuRouter = require("./routes/menu.routes");

const app = express();
app.get("/health", (req, res) => {
  const state = mongoose.connection.readyState;
  if (state === 1) {
    return res.status(200).json({ status: "ok", db: 1 });
  }
  return res.status(503).json({ status: "degraded", db: state });
});

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.status(200).json({ data: { message: "Menu API running" } });
});

app.use("/menu-items", menuRouter);

// 404 handler — any unmatched route
app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

// Global error handler — MUST be last, MUST have 4 args
app.use((err, req, res, next) => {
  // Handle Mongoose CastError (bad ObjectId format) as 404
  if (err.name === "CastError") {
    return res.status(404).json({
      error: { message: "Menu item not found", statusCode: 404 },
    });
  }

  // Handle Mongoose ValidationError as 400
  if (err.name === "ValidationError") {
    const fieldErrors = {};
    for (const field in err.errors) {
      fieldErrors[field] = err.errors[field].message;
    }
    return res.status(400).json({ error: { fieldErrors } });
  }

  // Handle our custom AppError
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";
  return res.status(statusCode).json({
    error: { message, statusCode },
  });
});

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();
// Graceful shutdown
async function shutdown(signal) {
  console.log(`\n${signal} received — closing mongo connection`);
  await mongoose.connection.close();
  console.log("exiting");
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
