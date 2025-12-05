const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const passport = require('passport');

const User = mongoose.model('User');

const showRegister = (req, res) => {
  res.render('register', {
    title: 'Register',
    message: '',
    formData: {}
  });
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.render('register', {
      title: 'Register',
      message: 'All fields are required.',
      formData: { name, email }
    });
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.render('register', {
        title: 'Register',
        message: 'That email is already registered.',
        formData: { name, email }
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword
    });

    return res.redirect('/login?registered=1');
  } catch (err) {
    console.error('registerUser error:', err);
    return res.render('register', {
      title: 'Register',
      message: 'There was a problem creating your account.',
      formData: { name, email }
    });
  }
};

const showLogin = (req, res) => {
  let message = '';

  if (req.query.error) {
    message = 'Invalid email or password.';
  } else if (req.query.registered) {
    message = 'Registration successful. Please log in.';
  }

  res.render('login', {
    title: 'Login',
    message
  });
};

const loginUser = (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/home',
    failureRedirect: '/login?error=1'
  })(req, res, next);
};

const requireAuth = (req, res, next) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return res.redirect('/login');
  }
  next();
};

module.exports = {
  showRegister,
  registerUser,
  showLogin,
  loginUser,
  requireAuth
};
