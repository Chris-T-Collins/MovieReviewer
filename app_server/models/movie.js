const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  author: String,
  rating: { type: Number, required: true, min: 0, max: 5 },
  text: String,
  createdOn: { type: Date, default: Date.now }
});

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  director: String,
  year: Number,
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviews: [reviewSchema]
});

mongoose.model('Movie', movieSchema);
