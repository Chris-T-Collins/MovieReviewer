const login = (req, res) => {
  const { email, password } = req.query;

  if (email && password) {
    return res.redirect('/home');
  }

  res.render('login', { title: 'Login — Movie Reviewer' });
};

const register = (req, res) => {
  res.render('register', { title: 'Register — Movie Reviewer' });
};

module.exports = { login, register };
