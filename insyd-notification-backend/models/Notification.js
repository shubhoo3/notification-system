const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  type: { type: String, required: true }, // 'like', 'follow', 'comment'
  content: { type: String, required: true },
  status: { type: String, enum: ['unread', 'read'], default: 'unread' },
  timestamp: { type: Date, default: Date.now },
});

// Index for faster lookups
NotificationSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('Notification', NotificationSchema);
