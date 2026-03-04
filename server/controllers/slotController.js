const DarshanSlot = require("../models/DarshanSlot");

// Create Slot
exports.createSlot = async (req, res) => {
  try {
    const slot = await DarshanSlot.create(req.body);
    res.status(201).json({
      message: "Darshan slot created successfully",
      slot
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Slots
exports.getAllSlots = async (req, res) => {
  try {
    const slots = await DarshanSlot.find().populate("temple");
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};