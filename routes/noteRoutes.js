
const express = require('express');
const router = express.Router();

const {
    getNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

// GET all notes
router.get('/', getNotes);

// GET note by ID
router.get('/:id', getNoteById);

// CREATE a note
router.post('/', createNote);

// UPDATE a note
router.put('/:id', updateNote);

// DELETE a note
router.delete('/:id', deleteNote);

module.exports = router;
