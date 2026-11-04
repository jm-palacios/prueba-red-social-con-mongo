const mongoose = require('mongoose');

const postimageSchema = new mongoose.Schema(
  {
    url: {
      type: String, required: true
    },    
  }, 
);

module.exports = mongoose.model('Postimage', postimageSchema);