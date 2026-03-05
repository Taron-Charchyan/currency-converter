const mongoose = require('mongoose');

const ConversionHistorySchema = new mongoose.Schema({
  from: String,
  to: String,
  amount: Number,
  result: Number,
  rate: Number,
  convertedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('ConversionHistory', ConversionHistorySchema);
