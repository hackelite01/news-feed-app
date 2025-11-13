const mongoose = require("mongoose");

// Preferences schema for MongoDB
const preferencesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One-to-one relationship with User
    },
    country: {
      type: String,
      default: "en",
    },
    category: {
      type: String,
      default: "general",
    },
    apiSource: {
      type: String,
      default: "all",
    },
  },
  {
    timestamps: true,
  }
);

const Preferences = mongoose.model("Preferences", preferencesSchema);

module.exports = Preferences;
