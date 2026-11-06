const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema(
  {
    name: {
      type: String, trim: true
    },
  },
  {
    id: false
  }
);

tagSchema.virtual('post', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'tag'
})

tagSchema.set('JSON', { virtuals: true })
tagSchema.set('toObject', { virtuals: true })

module.exports = mongoose.model('Tag', tagSchema);