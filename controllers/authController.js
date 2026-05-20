const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

// Show signup page
exports.showSignup = (req, res) => {
    res.render('signup');
};

// Signup
exports.signup = async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

  await User.create({

    username: req.body.username,

    password: hashedPassword,

    role: req.body.role
});

    res.redirect('/login');
};

// Show login page
exports.showLogin = (req, res) => {
    res.render('login');
};

// Login
exports.login = async (req, res) => {
    const user = await User.findOne({ username: req.body.username });

    if (user && await bcrypt.compare(req.body.password, user.password)) {
        req.session.userId = user._id;
        req.session.role = user.role;
        res.redirect('/');
    } else {
        res.send("Invalid credentials");
    }
};

// Logout
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};