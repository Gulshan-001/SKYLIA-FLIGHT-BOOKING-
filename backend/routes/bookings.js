const express = require("express");
const router = express.Router();
const Booking = require("../models/Bookings");
const authMiddleware = require("../middleware/authMiddleware");

// PROTECTED: Only logged-in users can book
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { flightId, name, email, date, seats } = req.body;

    if (!flightId || !name || !email || !date || !seats) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBooking = new Booking({
      userId: req.user.id, // Get user from token
      flightId,
      name,
      email,
      date,
      seats,
    });

    await newBooking.save();
    res.status(201).json({ message: "Booking successful", booking: newBooking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});


// GET BOOKINGS FOR CURRENT USER
router.get("/user", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate("flightId");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

module.exports = router;
