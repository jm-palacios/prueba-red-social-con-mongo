const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
    {
        description: {
            type: String, required: true, trim: true
        },
        datePost: {
            type: Date, require: true, default: Date.now
        },
    },
);

module.exports = mongoose.model('Post', postSchema);