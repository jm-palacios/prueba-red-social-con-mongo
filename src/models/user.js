const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    nickName: {
      type: String, required: true, unique: true, minlength: 6, trim: true
    },
    name: {
      type: String, trim: true
    },
    password: {
      type: String, required: true, minlength: 6
    }
  }, 
);

module.exports = mongoose.model('User', userSchema);