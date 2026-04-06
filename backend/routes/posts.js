const express = require('express');
const mongoose = require('mongoose');
const router  = express.Router();

// ── Schema ───────────────────────────────────────────────────────────────────
const commentSchema = new mongoose.Schema({
  author:    { type: String, required: true },
  text:      { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  body:     { type: String, required: true },
  author:   { type: String, required: true },
  category: {
    type: String,
    enum: ['general', 'event', 'health', 'market', 'meeting'],
    default: 'general'
  },
  likes:    { type: Number, default: 0 },
  comments: [commentSchema]
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);

// ── GET all posts ─────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'all' ? { category } : {};
    const posts = await Post.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// ── GET single post ───────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});

// ── POST create post ──────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, body, author, category } = req.body;
    if (!title || !body || !author) {
      return res.status(400).json({ error: 'Title, body and author are required' });
    }
    const post = new Post({ title, body, author, category });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// ── PUT like a post ───────────────────────────────────────────────────────────
router.put('/:id/like', async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to like post' });
  }
});

// ── POST add comment ──────────────────────────────────────────────────────────
router.post('/:id/comments', async (req, res) => {
  try {
    const { author, text } = req.body;
    if (!author || !text) {
      return res.status(400).json({ error: 'Author and text are required' });
    }
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: { author, text } } },
      { new: true }
    );
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

// ── DELETE post ───────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete post' });
  }
});

module.exports = router;
