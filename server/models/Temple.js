const mongoose = require("mongoose");

const templeSchema = new mongoose.Schema(
  {
    templeName: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true
    },
    darshanStartTime: {
      type: String,
      required: true
    },
    darshanEndTime: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    image: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Temple", templeSchema);