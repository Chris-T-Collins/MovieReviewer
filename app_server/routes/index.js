const express = require('express');
const router = express.Router();

const ctrlMain = require('../controllers/main');
const ctrlMovies = require('../controllers/movies');
const ctrlAuth = require('../controllers/auth');

router.get('/', ctrlAuth.requireAuth, ctrlMain.homepage);
router.get('/home', ctrlAuth.requireAuth, ctrlMain.homepage);

router.get('/login', ctrlAuth.showLogin);
router.post('/login', ctrlAuth.loginUser);

router.get('/register', ctrlAuth.showRegister);
router.post('/register', ctrlAuth.registerUser);

router.get('/logout', (req, res, next) => {
  if (req.logout) {
    req.logout(err => {
      if (err) { return next(err); }
      req.session.save(err2 => {
        if (err2) { return next(err2); }
        res.redirect('/login');
      });
    });
  } else {
    res.redirect('/login');
  }
});

module.exports = router;
