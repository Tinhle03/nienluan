const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  type:        { type: String, enum: ['lost', 'adopt'], required: true },
  petName:     { type: String, default: '' },
  petType:     { type: String, required: true },   // chó, mèo, ...
  breed:       { type: String, default: '' },
  color:       { type: String, default: '' },
  age:         { type: String, default: '' },
  area:        { type: String, required: true },
  lostDate:    { type: Date },
  description: { type: String, default: '' },
  images:      [String],
  health:      { type: String, default: '' },      // dành cho adopt
  condition:   { type: String, default: '' },      // điều kiện nhận nuôi
  contact: {
    phone: { type: String, default: '' },
    email: { type: String, default: '' }
  },
  status:  { type: String, enum: ['active', 'resolved'], default: 'active' },
  author:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);