const request = require('request');

const apiOptions = {
  server: 'http://localhost:3000'
};

if (process.env.NODE_ENV === 'production') {
   apiOptions.server = 'https://moviereviewer-eedk.onrender.com';
}

const _renderHomepage = function (req, res, movieList) {
  const q = (req.query.q || '').toLowerCase();
  let movies = Array.isArray(movieList) ? movieList : [];

  if (q) {
    movies = movies.filter(m =>
      (m.title || '').toLowerCase().includes(q) ||
      (m.director || '').toLowerCase().includes(q)
    );
  }

  res.render('movies-list', {
    title: 'Movie Reviewer - Home',
    pageHeader: {
      title: 'Movie Reviewer',
      strapline: 'Find and read reviews'
    },
    movies,
    query: req.query.q || ''
  });
};

const homelist = function (req, res) {
  const path = '/api/movies';
  const requestOptions = {
    url: apiOptions.server + path,
    method: 'GET',
    json: {}
  };

  request(requestOptions, (err, response, body) => {
    if (err) {
      console.error('API error:', err);
      return res.status(500).render('error', {
        title: 'API Error',
        message: 'Could not contact the movie API.'
      });
    }
    if (response && response.statusCode !== 200) {
      console.error('API status:', response.statusCode);
      return res.status(response.statusCode).render('error', {
        title: 'API Error',
        message: 'Unexpected response from the movie API.'
      });
    }

    _renderHomepage(req, res, body);
  });
};

module.exports = { homelist };
