// db.js
const mongoose = require("mongoose");

// We export an async function because mongoose.connect() returns a promise.
// index.js will `await` this before starting the server.
async function connectDB() {
  // Step 1: Read the URI from environment variables.
  const uri = process.env.MONGODB_URI;

  // Step 2: Fail fast if the URI is missing.
  // Better to crash now with a clear message than to mysteriously hang later.
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  // Step 3: Register lifecycle listeners BEFORE connecting.
  // If we registered them after, we might miss the 'connected' event
  // that fires the instant the connection succeeds.

  mongoose.connection.on("connected", () => {
    console.log("✓ MongoDB connected");
  });

  mongoose.connection.on("error", (err) => {
    console.error("✗ MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("⚠ MongoDB disconnected");
  });

  // Step 4: Actually connect. This returns a promise we await.
  // Once this resolves, the 'connected' listener above will fire.
  await mongoose.connect(uri);
}

module.exports = connectDB;
