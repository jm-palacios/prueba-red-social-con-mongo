const mongoose = require('mongoose');

const postimageSchema = new mongoose.Schema(
  {
    url: {
      type: String, required: true
    },    
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post'
    }
  }, 
);

module.exports = mongoose.model('Postimage', postimageSchema);