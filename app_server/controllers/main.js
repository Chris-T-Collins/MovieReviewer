const mongoose = require('mongoose');
const Movie = mongoose.model('Movie');

const homepage = async (req, res) => {
  try {
    const q = req.query.q || '';

    let filter = {};
    if (q) {
      const regex = new RegExp(q, 'i');
      filter = { $or: [{ title: regex }, { director: regex }] };
    }

    const movies = await Movie.find(filter).lean();

    res.render('movies-list', {
      title: 'Movie Reviewer',
      movies,
      query: q
    });
  } catch (err) {
    console.error('Error loading movies for homepage:', err);

    res.render('movies-list', {
      title: 'Movie Reviewer',
      movies: [],
      query: req.query.q || '',
      error: 'Could not load movies from the database.'
    });
  }
};

module.exports = { homepage };
