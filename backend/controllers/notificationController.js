const Notification = require('../models/Notification');

exports.getNotifications = async (req, res) => {
  try {
    const notes = await Notification.find({ user: req.user.id }).sort('-createdAt').populate('from', 'name avatar').populate('post', 'petName');
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUnreadCount = async (req, res) => {
  try {
    const messageCount = await Notification.countDocuments({ user: req.user.id, read: false, type: 'message' });
    const commentCount = await Notification.countDocuments({ user: req.user.id, read: false, type: 'comment' });
    res.json({ message: messageCount, comment: commentCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.markRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ message: 'Marked read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.markMessagesFromUserRead = async (req, res) => {
  try {
    const other = req.params.userId;
    await Notification.updateMany({ user: req.user.id, type: 'message', from: other, read: false }, { read: true });
    res.json({ message: 'Marked message notifications read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.markPostCommentsRead = async (req, res) => {
  try {
    const postId = req.params.postId;
    await Notification.updateMany({ user: req.user.id, type: 'comment', post: postId, read: false }, { read: true });
    res.json({ message: 'Marked post comment notifications read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
