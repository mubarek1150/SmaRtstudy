
const Note = require("../models/Note");

// Get all notes belonging to the logged-in user
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id })
            .sort({ updatedAt: -1 });

        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new note
const createNote = async (req, res) => {
    try {
        const { title, subject, content } = req.body;

        if (!title || !subject || !content) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        const note = await Note.create({
            user: req.user.id,
            title,
            subject,
            content
        });

        res.status(201).json({
            message: "Note saved successfully.",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a note
const updateNote = async (req, res) => {
    try {
        const { title, subject, content } = req.body;

        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { title, subject, content },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found."
            });
        }

        res.status(200).json({
            message: "Note updated successfully.",
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a note
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found."
            });
        }

        res.status(200).json({
            message: "Note deleted successfully."
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getNotes,
    createNote,
    updateNote,
    deleteNote
};
