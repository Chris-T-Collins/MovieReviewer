const mongoose = require('mongoose');
const Movie = mongoose.model('Movie');

const moviesList = async (req, res) => {
  try {
    const q = (req.query.q || '').toLowerCase();

    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { director: { $regex: q, $options: 'i' } }
      ];
    }

    const movies = await Movie.find(filter).lean();
    return res.status(200).json(movies);
  } catch (err) {
    console.error('Error fetching movies (API):', err);
    return res.status(500).json({ message: 'Error fetching movies' });
  }
};

module.exports = {
  moviesList
};
