const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema(
  {
    nameTag: {
      type: String, trim: true
    },
  },
  {
    id: false
  }
);

tagSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'tags'
})

tagSchema.set('JSON', { virtuals: true })
tagSchema.set('toObject', { virtuals: true })

module.exports = mongoose.model('Tag', tagSchema);