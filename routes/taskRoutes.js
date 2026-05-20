const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');

const authController = require('../controllers/authController');

const authMiddleware = require('../middleware/authMiddleware');

const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', (req, res) => {

    res.render('home');

});
// Show tasks
router.get('/', authMiddleware, taskController.getHome);

// Add task
router.post('/add',authMiddleware, taskController.addTask);

module.exports = router;

// Delete
router.get('/delete/:id', authMiddleware, taskController.deleteTask);

// Toggle complete
router.get('/toggle/:id', authMiddleware, taskController.toggleTask);


router.get('/signup', authController.showSignup);
router.post('/signup', authController.signup);

router.get('/login', authController.showLogin);
router.post('/login', authController.login);

router.get('/logout', authMiddleware, authController.logout);

router.get(
    '/admin',
    authMiddleware,
    adminMiddleware,
    (req, res) => {

        res.send('Welcome Admin');

    }
);