const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  imageUrl: { type: String, required: true }, 
  caption: { type: String, default: 'Gym Progress' },
  date: { type: Date, required: true } // Now it accepts the date from your HTML
});

module.exports = mongoose.model('Gallery', gallerySchema);