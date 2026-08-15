const Post = require('../models/Post');

// Tạo bài đăng
exports.createPost = async (req, res) => {
  try {
    const images = req.files ? req.files.map(f => f.filename) : [];
    const post = await Post.create({
      ...req.body,
      images,
      author: req.user.id
    });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy danh sách + tìm kiếm + lọc
exports.getPosts = async (req, res) => {
  try {
    const { type, petType, area, status, search } = req.query;
    const filter = {};

    if (type)    filter.type = type;
    if (petType) filter.petType = new RegExp(petType, 'i');
    if (area)    filter.area   = new RegExp(area, 'i');
    if (status)  filter.status = status;
    if (search)  filter.petName = new RegExp(search, 'i');

    const posts = await Post.find(filter)
      .populate('author', 'name email phone')
      .sort('-createdAt');

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy chi tiết 1 bài
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name email phone avatar');
    if (!post) return res.status(404).json({ message: 'Không tìm thấy bài đăng' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Cập nhật bài đăng
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post)
      return res.status(404).json({ message: 'Không tìm thấy bài đăng' })

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Không có quyền chỉnh sửa' })

    const updateData = { ...req.body }

    // Xử lý contact
    if (req.body['contact[phone]'] !== undefined || req.body['contact[email]'] !== undefined) {
      updateData.contact = {
        phone: req.body['contact[phone]'] ?? post.contact?.phone ?? '',
        email: req.body['contact[email]'] ?? post.contact?.email ?? ''
      }
      delete updateData['contact[phone]']
      delete updateData['contact[email]']
    }

    // Xử lý ảnh
    if (req.files?.length) {
      // Có ảnh mới → dùng ảnh mới
      updateData.images = req.files.map(f => f.filename)
    } else if (req.body['keepImages[]']) {
      // Không có ảnh mới → giữ ảnh được chỉ định
      const kept = Array.isArray(req.body['keepImages[]'])
        ? req.body['keepImages[]']
        : [req.body['keepImages[]']]
      updateData.images = kept
    }
    // Xóa field keepImages khỏi updateData
    delete updateData['keepImages[]']

    const updated = await Post.findByIdAndUpdate(req.params.id, updateData, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Xóa bài đăng
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Không tìm thấy' });
    if (post.author.toString() !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Không có quyền xóa' });

    await post.deleteOne();
    res.json({ message: 'Đã xóa bài đăng' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Bài đăng của chính mình
exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user.id }).sort('-createdAt');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};