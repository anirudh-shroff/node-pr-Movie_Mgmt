const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
    genre: {
      type: String
    },
    releaseYear: {
      type: Number
    },
    poster: {
      type: String
    }  
  },
  { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);

module.exports = { Movie };
