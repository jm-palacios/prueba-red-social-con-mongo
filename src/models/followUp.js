const mongoose = require('mongoose');


const followUpSchema = new mongoose.Schema({
    follower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    followed: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    dateFolloUp: {
        type: Date,
        default: Date.now
    }
});

// Índice único compuesto para evitar que se sigan dos veces
followUpSchema.index({ follower: 1, followed: 1 }, { unique: true });

module.exports = mongoose.model('FollowUp', followUpSchema);