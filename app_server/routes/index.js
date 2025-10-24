const express = require('express');
const router = express.Router();

const ctrlMovies = require('../controllers/movies');
const ctrlAuth = require('../controllers/auth');

router.get('/', (req, res) => res.redirect('/login'));

router.get('/login', ctrlAuth.login);
router.get('/register', ctrlAuth.register);

router.get('/home', ctrlMovies.homelist);

module.exports = router;
