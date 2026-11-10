const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
    {
        description: {
            type: String, required: true, trim: true
        },
        datePost: {
            type: Date, default: Date.now
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        tags: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Tag'
        }]
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
        id: false
    }
);

postSchema.virtual('images', {
    ref: 'Postimage',
    localField: '_id',
    foreignField: 'post'
});

postSchema.virtual('comments', {
    ref: 'Comment',
    localField: '_id',
    foreignField: 'post'
});

module.exports = mongoose.model('Post', postSchema);