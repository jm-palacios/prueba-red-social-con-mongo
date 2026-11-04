const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    nickname: {
      type: String, required: true, unique: true, minlength: 6, trim: true
    },
    name: {
      type: String, minlength: 6, trim: true
    },
    password: {
      type: String, required: true, minlength: 6
    }
  }, 
);

module.exports = mongoose.model('User', userSchema);