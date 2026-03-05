const mongoose = require('mongoose');

const RateSchema = new mongoose.Schema({
  base: { type: String, required: true, unique: true },
  rates: { type: Map, of: Number },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Rate', RateSchema);
