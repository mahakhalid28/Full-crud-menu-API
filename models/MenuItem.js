// models/MenuItem.js
const mongoose = require("mongoose");

// Step 1: Define the schema.
// First argument = the field definitions.
// Second argument = schema-level options (like timestamps).
const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"], // [validator, custom error message] — better UX
      trim: true, // auto-removes leading/trailing whitespace
      minlength: [2, "Name must be at least 2 characters"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"], // rejects negative numbers
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Mains", "Sides", "Drinks", "Desserts"],
        message: "{VALUE} is not a valid category", // {VALUE} = whatever the user sent
      },
    },

    available: {
      type: Boolean,
      default: true, // if client omits this field, Mongoose sets it to true
    },
  },
  {
    timestamps: true, // adds createdAt + updatedAt automatically
  },
);

// Step 2: Build a model from the schema.
// 'MenuItem' becomes the collection name 'menuitems' in MongoDB (auto pluralized + lowercased).
const MenuItem = mongoose.model("MenuItem", menuItemSchema);

// Step 3: Export the model so controllers can import and use it.
module.exports = MenuItem;
