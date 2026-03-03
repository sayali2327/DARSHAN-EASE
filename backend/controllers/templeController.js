const Temple = require("../models/Temple");

// Create Temple (Admin only later)
exports.createTemple = async (req, res) => {
  try {
    const temple = await Temple.create(req.body);
    res.status(201).json({
      message: "Temple created successfully",
      temple
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Temples (Public)
exports.getAllTemples = async (req, res) => {
  try {
    const temples = await Temple.find();
    res.json(temples);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};