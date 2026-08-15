const Message = require('../models/Message');
const User = require('../models/User');
const Notification = require('../models/Notification');

exports.sendMessage = async (req, res) => {
  try {
    const { to, text } = req.body;
    if (!to || !text) return res.status(400).json({ message: 'Thiếu thông tin' });

    const msg = await Message.create({ from: req.user.id, to, text });
    await msg.populate('from', 'name avatar');
    await msg.populate('to', 'name avatar');
    // Create notification for recipient
    if (to.toString() !== req.user.id) {
      await Notification.create({ user: to, type: 'message', from: req.user.id, ref: msg._id });
    }
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConversations = async (req, res) => {
  try {
    const me = req.user.id;
    const msgs = await Message.find({ $or: [{ from: me }, { to: me }] })
      .sort('-createdAt')
      .populate('from', 'name avatar')
      .populate('to', 'name avatar');

    // Build simple conversation list by partner
    const seen = new Set();
    const conv = [];
    for (const m of msgs) {
      const partner = m.from._id.toString() === me ? m.to : m.from;
      const pid = partner._id.toString();
      if (seen.has(pid)) continue;
      seen.add(pid);
      conv.push({ partner, lastMessage: m });
    }

    res.json(conv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMessagesWith = async (req, res) => {
  try {
    const me = req.user.id;
    const other = req.params.userId;
    const msgs = await Message.find({
      $or: [
        { from: me, to: other },
        { from: other, to: me }
      ]
    }).sort('createdAt').populate('from', 'name avatar').populate('to', 'name avatar');

    res.json(msgs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
