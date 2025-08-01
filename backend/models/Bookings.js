const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  flightId: { type: mongoose.Schema.Types.ObjectId, ref: "Flight", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true }, // or use Date if needed
  seats: { type: Number, required: true }, // ✅ Add this
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Booking", bookingSchema);
