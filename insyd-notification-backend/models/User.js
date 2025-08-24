const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  email: { type: String, required: true },
  preferences: {
    inApp: { type: Boolean, default: true }
  }
});
module.exports = mongoose.model('User', UserSchema);