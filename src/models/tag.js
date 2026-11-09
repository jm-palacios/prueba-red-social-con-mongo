const mongoose = require('mongoose');

const tagSchema = new mongoose.Schema(
  {
    nameTag: {
      type: String, trim: true
    },
  },
  {
    id: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

tagSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'tags'
});

module.exports = mongoose.model('Tag', tagSchema);