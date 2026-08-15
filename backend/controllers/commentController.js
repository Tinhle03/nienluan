const Comment = require('../models/Comment');
const Post = require('../models/Post');
const Notification = require('../models/Notification');

exports.addComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Nội dung trống' });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Không tìm thấy bài' });

    const comment = await Comment.create({ post: postId, author: req.user.id, text });
    await comment.populate('author', 'name avatar');
      // Create notification for post author (if commenter is not the author)
      if (post.author.toString() !== req.user.id) {
        await Notification.create({
          user: post.author,
          type: 'comment',
          from: req.user.id,
          post: postId,
          ref: comment._id
        });
      }
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const postId = req.params.id;
    const comments = await Comment.find({ post: postId }).sort('-createdAt').populate('author', 'name avatar');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { postId, commentId } = req.params;
    const comment = await Comment.findById(commentId);
    if (!comment) return res.status(404).json({ message: 'Không tìm thấy comment' });

    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Không có quyền xóa' });

    await comment.deleteOne();
    res.json({ message: 'Đã xóa bình luận' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
