const { User, Post, PostImage, Tag, Comment, FollowUp } = require('../models');

// 1. Verificar Usuario
const checkUserExists = async (req, res, next) => {
  try {
    const userId = req.params.id || req.body.user;
    if (!userId) {
      return res.status(400).json({
        message: 'Datos inválidos',
        error: 'El ID del post es obligatorio'
      });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'El usuario especificado no existe' });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar el usuario', error: error.message });
  }
};

// 2. Verificar Publicación (Post)
const checkPostExists = async (req, res, next) => {
  try {
    const postId = req.params.id || req.params.postId || req.body.post || req.body.postId;
    if (!postId) {
      return res.status(400).json({
        message: 'Datos inválidos',
        error: 'El ID del post es obligatorio'
      });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'El posteo especificado no existe' });
    }
    req.post = post;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar el posteo', error: error.message });
  }
};

// 3. Verificar Imagen de Publicación (PostImage)
const checkPostImageExists = async (req, res, next) => {
  try {
    const imageId = req.params.imageId || req.params.id;
    if (!imageId) {
      return res.status(400).json({
        message: 'Datos inválidos',
        error: 'El ID del post es obligatorio'
      });
    }

    const image = await PostImage.findById(imageId);
    if (!image) {
      return res.status(404).json({ message: 'La imagen especificada no existe' });
    }
    req.postImage = image;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar la imagen', error: error.message });
  }
};

// 4. Verificar Etiqueta (Tag)
const checkTagExists = async (req, res, next) => {
  try {
    const tagId = req.params.id || req.body.tag;
    if (!tagId) {
      return res.status(400).json({ 
        message: 'Datos inválidos', 
        error: 'El ID del post es obligatorio' 
      });
    }

    const tag = await Tag.findById(tagId);
    if (!tag) {
      return res.status(404).json({ message: 'La etiqueta especificada no existe' });
    }
    req.tag = tag;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar la etiqueta', error: error.message });
  }
};

// 5. Verificar Comentario (Comment)
const checkCommentExists = async (req, res, next) => {
  try {
    const commentId = req.params.id;
    if (!commentId) {
      return res.status(400).json({ 
        message: 'Datos inválidos', 
        error: 'El ID del post es obligatorio' 
      });
    }

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: 'El comentario especificado no existe' });
    }
    req.comment = comment;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar el comentario', error: error.message });
  }
};

//6. Verificar que el nickName no este duplicado
const checkDuplicateNickname = async (req, res, next) => {
  try {
    const { nickName } = req.body;
    if (!nickName) {
      return res.status(400).json({ 
        message: 'Datos inválidos', 
        error: 'El ID del post es obligatorio' 
      });
    }

    // Buscamos si ya existe algún usuario con ese nickName
    const existingUser = await User.findOne({ nickName });

    if (existingUser) {
      // Si estamos en un PUT (actualización), permitimos si el nickname pertenece al mismo usuario
      const isSelfUpdate = req.params.id && existingUser._id.toString() === req.params.id;

      if (!isSelfUpdate) {
        return res.status(409).json({
          message: 'El nombre de usuario (nickName) ya se encuentra registrado'
        });
      }
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: 'Error al verificar la disponibilidad del nickname',
      error: error.message
    });
  }
};

//7. Verifica la existencia del ususario seguidor com el seguido
const checkFollowUsersExists = async (req, res, next) => {
  try {
    const { followerId, followedId } = req.params;

    const [follower, followed] = await Promise.all([
      User.findById(followerId),
      User.findById(followedId)
    ]);

    if (!follower || !followed) {
      return res.status(404).json({
        message: 'Uno o ambos usuarios especificados no existen'
      });
    }

    // Adjuntamos a req por si el controlador los necesita
    req.follower = follower;
    req.followed = followed;
    next();
  } catch (error) {
    res.status(500).json({
      message: 'Error al verificar usuarios para el seguimiento',
      error: error.message
    });
  }
};

//8. Verifica que no exita la relacion para el POST y que si exista para el DELETE
const checkFollowRelationExists = (shouldExist = true) => async (req, res, next) => {
  try {
    const { followerId, followedId } = req.params;

    const followRelation = await FollowUp.findOne({
      follower: followerId,
      followed: followedId
    });

    if (shouldExist && !followRelation) {
      // Para DELETE: Se esperaba que existiera para borrarla, pero no existe
      return res.status(404).json({
        message: 'No existe la relación de seguimiento para eliminar'
      });
    }

    if (!shouldExist && followRelation) {
      // Para POST: No se esperaba que existiera, pero ya existe
      return res.status(409).json({
        message: 'Ya sigues a este usuario'
      });
    }

    // Guardamos la relación en req.followRelation si existía (útil para el DELETE)
    req.followRelation = followRelation;
    next();
  } catch (error) {
    res.status(500).json({
      message: 'Error al verificar la relación de seguimiento',
      error: error.message
    });
  }
};

//9. Verificamos que las etiquetas existan para agregarlas
const checkTagsExist = async (req, res, next) => {
  try {
    const { tagIds } = req.body;

    // Si viene un array de IDs, buscamos cuántos existen en la colección Tag
    if (Array.isArray(tagIds) && tagIds.length > 0) {
      const count = await Tag.countDocuments({ _id: { $in: tagIds } });

      // Si la cantidad encontrada en la BD no coincide con los IDs enviados:
      if (count !== tagIds.length) {
        return res.status(404).json({
          message: 'Uno o más tags especificados no existen en la base de datos'
        });
      }
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: 'Error al verificar la existencia de los tags',
      error: error.message
    });
  }
};

//10. Verificamos que las Tags este relacionas con un POST
const checkPostTagRelationExists = async (req, res, next) => {
  try {
    const { tagId } = req.params;
    const post = req.post; // Inyectado por checkPostExists

    // Verificamos si la etiqueta está presente en el array del post
    const hasTag = post.tags.some(t => t.toString() === tagId);

    if (!hasTag) {
      return res.status(404).json({
        message: 'La relación no existe: la etiqueta no está asociada a este post'
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: 'Error al verificar la relación entre el post y la etiqueta',
      error: error.message
    });
  }
};

module.exports = {
  checkUserExists,
  checkPostExists,
  checkPostImageExists,
  checkTagExists,
  checkCommentExists,
  checkDuplicateNickname,
  checkFollowUsersExists,
  checkFollowRelationExists,
  checkTagsExist,
  checkPostTagRelationExists
};