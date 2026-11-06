const followUpSchema = new Schema({
    follower: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    followed: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    dateFolloUp: {
        type: Date,
        default: Date.now
    }
});

// Índice único compuesto para evitar que se sigan dos veces
seguimientoSchema.index({ follower: 1, followed: 1 }, { unique: true });

const Seguimiento = mongoose.model('FollowUp', followUpSchema);