const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// POST /api/notes — Create a new note
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are required" });
    }

    const note = new Note({ title, description });
    await note.save();

    res.status(201).json({ message: "Note created successfully" });
  } catch (error) {
    console.error("Error creating note:", error.message);
    res.status(500).json({ message: "Server error while creating note" });
  }
});

// GET /api/notes — Fetch all notes (newest first)
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error.message);
    res.status(500).json({ message: "Server error while fetching notes" });
  }
});

// PUT /api/notes/:id — Update a note
router.put("/:id", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are required" });
    }

    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Note updated successfully", note });
  } catch (error) {
    console.error("Error updating note:", error.message);
    res.status(500).json({ message: "Server error while updating note" });
  }
});

// DELETE /api/notes/:id — Delete a note
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error deleting note:", error.message);
    res.status(500).json({ message: "Server error while deleting note" });
  }
});

module.exports = router;
