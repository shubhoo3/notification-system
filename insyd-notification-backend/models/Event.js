const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  type: { type: String, required: true }, // 'like', 'follow', 'comment'
  sourceUserId: { type: String, required: true },
  targetUserId: { type: String, required: true },
  data: { type: Object },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Event', EventSchema);
