const Task = require("../models/Task");

// Get all tasks for the logged-in user
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id })
            .sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to get tasks",
            error: error.message
        });
    }
};

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, subject, description, dueDate, priority } = req.body;

        if (!title || !subject || !dueDate) {
            return res.status(400).json({
                message: "Title, subject, and due date are required"
            });
        }

        const task = await Task.create({
            user: req.user.id,
            title,
            subject,
            description,
            dueDate,
            priority
        });

        res.status(201).json({
            success: true,
            message: "Study task created successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: "Could not create task",
            error: error.message
        });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(400).json({
            message: "Could not update task",
            error: error.message
        });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not delete task",
            error: error.message
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};