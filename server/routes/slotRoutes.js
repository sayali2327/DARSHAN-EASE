const express = require("express");
const router = express.Router();

const {
  createSlot,
  getAllSlots
} = require("../controllers/slotController");

const { protect } = require("../middleware/authMiddleware");

// Public
router.get("/", getAllSlots);

// Protected (later restrict to ADMIN/ORGANIZER)
router.post("/", protect, createSlot);

module.exports = router;