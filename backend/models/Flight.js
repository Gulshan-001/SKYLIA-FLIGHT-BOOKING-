const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  airline: String,
  flightNumber: String,
  from: String,
  to: String,
  departureTime: Date,
  arrivalTime: Date,
  duration: String,
  price: String,
  seats: Number,
  classType: String,
});

module.exports = mongoose.model('Flight', flightSchema);
