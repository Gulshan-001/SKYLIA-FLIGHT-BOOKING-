const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// Add a new flight
router.post('/', async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.status(201).json({ message: 'Flight added successfully' });
  } catch (error) {
    console.error('Error adding flight:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    console.error("Error fetching flights:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete a flight
router.delete("/:id", async (req, res) => {
  try {
    await Flight.findByIdAndDelete(req.params.id);
    res.json({ message: "Flight deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update a flight
router.put("/:id", async (req, res) => {
  try {
    await Flight.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Flight updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ NEW: Get a single flight by ID
router.get("/:id", async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ message: "Flight not found" });
    }
    res.json(flight);
  } catch (error) {
    console.error("Error fetching flight:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
