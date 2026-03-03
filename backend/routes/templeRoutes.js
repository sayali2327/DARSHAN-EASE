const express = require("express");
const router = express.Router();
const {
  createTemple,
  getAllTemples
} = require("../controllers/templeController");

const { protect } = require("../middleware/authMiddleware");

// Public route
router.get("/", getAllTemples);

// Protected route (later admin only)
router.post("/", protect, createTemple);

module.exports = router;