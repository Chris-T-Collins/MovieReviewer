const mongoose = require('mongoose');
const Movie = mongoose.model('Movie');

const homelist = async (req, res) => {
  try {
    const q = (req.query.q || '').toLowerCase();

    let movies = await Movie.find().lean();

    if (q) {
      movies = movies.filter(m =>
        m.title.toLowerCase().includes(q) ||
        (m.director || '').toLowerCase().includes(q)
      );
    }

res.render('movies-list', {
  movies,
  query: req.query.q || ''
});
  } catch (err) {
    console.error('Error fetching movies:', err);
    res.status(500).render('error', {
      title: 'Database Error',
      message: 'Could not load movies from the database.'
    });
  }
};

module.exports = { homelist };
