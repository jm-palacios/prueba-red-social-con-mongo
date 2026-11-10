const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    nickName: {
      type: String, required: true, unique: true, minlength: 6, trim: true
    },
    name: {
      type: String, trim: true
    },
    password: {
      type: String, required: true, minlength: 6
    }
  },
  {
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret.password; // <--- Elimina el campo password de la respuesta JSON
        return ret;
      }
    },
    toObject: { virtuals: true },
    id: false,
  }
);

// Virtuals 1 a M
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'user'
});

userSchema.virtual('comments', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'user'
});

// Virtuals de Seguimiento (FollowUp)
userSchema.virtual('following', {
  ref: 'FollowUp',
  localField: '_id',
  foreignField: 'follower'
});

userSchema.virtual('followers', {
  ref: 'FollowUp',
  localField: '_id',
  foreignField: 'followed'
});

// En models/User.js

userSchema.pre('deleteOne', { document: true, query: false }, async function () {
  // 1. Buscamos todos los posts de este usuario
  const userPosts = await mongoose.model('Post').find({ user: this._id });

  // 2. Ejecutamos deleteOne() en cada post para que se dispare 
  //    la cascada que ya armaste en Post (borrando sus comentarios e imágenes)
  for (const post of userPosts) {
    await post.deleteOne();
  }
});

module.exports = mongoose.model('User', userSchema);