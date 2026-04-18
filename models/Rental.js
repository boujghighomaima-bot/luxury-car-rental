const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  userName: String,
  carId: mongoose.Schema.Types.ObjectId,
  startDate: Date,
  endDate: Date,
  totalPrice: Number
});

module.exports = mongoose.model('Rental', rentalSchema);
