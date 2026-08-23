const passport = require('passport');
const mongoose = require('mongoose');
const User = mongoose.model('User');

const register = async (req, res) => {
  try {
    if (!req.body.name || !req.body.email || !req.body.password) {
      return res.status(400).json({
        message: 'All fields are required'
      });
    }

    const user = new User();

    user.name = req.body.name;
    user.email = req.body.email;

    user.setPassword(req.body.password);

    await user.save();

    const token = user.generateJwt();

    return res.status(200).json({
      token
    });
  } catch (err) {
    console.error('Registration error:', err);

    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Email already exists'
      });
    }

    return res.status(500).json({
      message: 'Registration failed'
    });
  }
};

const login = (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({
      message: 'All fields are required'
    });
  }

  passport.authenticate('local', (err, user, info) => {
    if (err) {
      console.error('Login error:', err);

      return res.status(500).json({
        message: 'Authentication failed'
      });
    }

    if (!user) {
      return res.status(401).json({
        message: info ? info.message : 'Invalid email or password'
      });
    }

    const token = user.generateJwt();

    return res.status(200).json({
      token
    });
  })(req, res);
};

module.exports = {
  register,
  login
};