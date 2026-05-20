const Task = require('../models/taskModel');

// Show tasks
exports.getHome = async (req, res) => {

    if (!req.session.userId) {
        return res.redirect('/login');
    }

    const tasks = await Task.find({
        user: req.session.userId
    });

    res.render('index', { tasks });
};

// Add task
exports.addTask = async (req, res) => {

    await Task.create({
        title: req.body.title,
        completed: false,
        user: req.session.userId
    });

    res.redirect('/');
};

// Delete task
exports.deleteTask = async (req, res) => {

    await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.session.userId
    });

    res.redirect('/');
};

// Toggle task
exports.toggleTask = async (req, res) => {

    const task = await Task.findOne({
        _id: req.params.id,
        user: req.session.userId
    });

    if (!task) {
        return res.send("Task not found");
    }

    task.completed = !task.completed;

    await task.save();

    res.redirect('/');
};