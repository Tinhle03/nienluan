const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // recipient
  type:  { type: String, enum: ['message','comment'], required: true },
  from:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // actor
  post:  { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  ref:   { type: mongoose.Schema.Types.ObjectId }, // related resource (comment id or message id)
  read:  { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
