const express  = require('express');
const mongoose = require('mongoose');
const router   = express.Router();

// ── Schema ───────────────────────────────────────────────────────────────────
const eventSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, default: '' },
  date:        { type: Date,   required: true },
  location:    { type: String, default: 'Village Centre' },
  organiser:   { type: String, default: 'Village Committee' }
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);

// ── GET all upcoming events ───────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ date: { $gte: new Date() } }).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// ── POST create event ─────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location, organiser } = req.body;
    if (!title || !date) {
      return res.status(400).json({ error: 'Title and date are required' });
    }
    const event = new Event({ title, description, date, location, organiser });
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// ── DELETE event ──────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

module.exports = router;
