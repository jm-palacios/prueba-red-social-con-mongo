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
// ⚡ CASCO EN CASCADA AUTOMÁTICO
// Se dispara sólo al ejecutar doc.deleteOne() sobre un documento de Post
postSchema.pre('deleteOne', { document: true, query: false }, async function () {
    // Elimina todos los comentarios asociados a este post
    await mongoose.model('Comment').deleteMany({ post: this._id });
    
    // Elimina todas las imágenes asociadas a este post (usando la colección Postimage que declaraste en el virtual)
    await mongoose.model('Postimage').deleteMany({ post: this._id });
});

module.exports = mongoose.model('Post', postSchema);