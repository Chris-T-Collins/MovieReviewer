const express = require('express');
const router = express.Router();

const ctrlMoviesApi = require('../controllers/movies');
const ctrlAuthApi = require('../controllers/auth');

router
  .route('/movies')
  .get(ctrlMoviesApi.moviesList);

router
  .route('/login')
  .post(ctrlAuthApi.login);

router
  .route('/register')
  .post(ctrlAuthApi.register);

module.exports = router;
