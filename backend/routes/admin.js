const router = require('express').Router();
const { auth, adminOnly } = require('../middleware/auth');
const User = require('../models/User');
const Post = require('../models/Post');

// Thống kê tổng quan
router.get('/stats', auth, adminOnly, async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalPosts = await Post.countDocuments();
  const lostPosts  = await Post.countDocuments({ type: 'lost' });
  const adoptPosts = await Post.countDocuments({ type: 'adopt' });
  res.json({ totalUsers, totalPosts, lostPosts, adoptPosts });
});

// Danh sách tất cả user
router.get('/users', auth, adminOnly, async (req, res) => {
  const users = await User.find().select('-password').sort('-createdAt');
  res.json(users);
});

// Xóa user
router.delete('/users/:id', auth, adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Đã xóa user' });
});

// Tất cả bài đăng (kể cả đã resolved)
router.get('/posts', auth, adminOnly, async (req, res) => {
  const posts = await Post.find().populate('author', 'name email').sort('-createdAt');
  res.json(posts);
});

// Xóa bài đăng vi phạm
router.delete('/posts/:id', auth, adminOnly, async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Đã xóa bài đăng' });
});

module.exports = router;