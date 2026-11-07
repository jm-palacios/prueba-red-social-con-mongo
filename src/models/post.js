const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
    {
        description: {
            type: String, required: true, trim: true
        },
        datePost: {
            type: Date, required: true, default: Date.now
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
);

module.exports = mongoose.model('Post', postSchema);