const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    token: {
      type: String,
      default: null // Stores the active session token - null means no active session
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
