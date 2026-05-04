const Note = require('../models/Note');

const getNotes = async (req, res) => {
  try {
    const { search = '', tag = '' } = req.query;

    const query = { user: req.user.id };

    if (search.trim()) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (tag.trim()) {
      query.tags = { $in: [tag.trim()] };
    }

    const notes = await Note.find(query).sort({ updatedAt: -1 });
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch notes' });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, description, tags = [] } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const note = await Note.create({
      user: req.user.id,
      title,
      description,
      tags: Array.isArray(tags) ? tags : []
    });

    return res.status(201).json(note);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create note' });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, tags } = req.body;

    const note = await Note.findOne({ _id: id, user: req.user.id });
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.title = title ?? note.title;
    note.description = description ?? note.description;
    note.tags = Array.isArray(tags) ? tags : note.tags;

    const updatedNote = await note.save();
    return res.status(200).json(updatedNote);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update note' });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await Note.findOneAndDelete({ _id: id, user: req.user.id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    return res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete note' });
  }
};

module.exports = { getNotes, createNote, updateNote, deleteNote };
