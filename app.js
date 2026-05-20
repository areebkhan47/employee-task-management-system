const express = require('express');
const app = express();

const session = require('express-session');

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

// Connect database
connectDB();

// Session middleware
app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: true
}));

// Middleware
app.use(express.urlencoded({ extended: true }));

// View engine
app.set('view engine', 'ejs');

// Routes
app.use('/', taskRoutes);

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});