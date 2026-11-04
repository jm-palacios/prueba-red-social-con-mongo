const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    text: {
      type: String, required: true, trim: true
    },
    dateComment: {
      type: Date, required: true, default: Date.now
    },    
  },  
);

 

module.exports = mongoose.model('Comment', commentSchema)