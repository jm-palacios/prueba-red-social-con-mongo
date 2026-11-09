const { User, FollowUp } = require("../models");

// 1. Obtener todos los usuarios (GET /)
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('_id nickname name');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ 
      error: "Error al obtener los usuarios", 
      details: error.message 
    });
  }
};

// 2. Obtener un usuario por ID con sus Virtuals (GET /:id)
const getUser = async (req, res) => {
  try {
    // Populamos los campos virtuales declarados en el Schema
    await req.user.populate([
      { path: 'posts', select: 'description datePost' },
      { path: 'comments', select: 'text dateComment' }
    ]);

    const { _id, nickname, name, posts, comments } = req.user.toObject();
    res.status(200).json({ _id, nickname, name, posts, comments });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al obtener el usuario', 
      error: error.message 
    });
  }
};

// 3. Crear usuario (POST /)
const createUser = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();

    // toJSON del Schema se encarga automáticamente de ocultar la contraseña
    res.status(201).json({ message: 'Usuario creado con éxito!!!', newUser });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al crear usuario', 
      error: error.message 
    });
  }
};

// 4. Actualizar usuario (PUT /:id)
const updateUser = async (req, res) => {
  try {
    // Copiamos req.body sobre el req.user cargado previamente por checkUserExists
    Object.assign(req.user, req.body);
    await req.user.save();

    res.status(200).json({ 
      message: 'Usuario modificado con éxito!!!', 
      user: req.user 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al actualizar el usuario', 
      error: error.message 
    });
  }
};

// 5. Eliminar usuario (DELETE /:id)
const deleteUser = async (req, res) => {
  try {
    // Eliminamos el documento precargado en req.user
    await req.user.deleteOne();
    res.status(200).json({ message: 'Usuario eliminado con éxito!!!' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error al eliminar usuario', 
      error: error.message 
    });
  }
};

// --- Gestión de la relación N:M (FollowUp) ---

// 6. Obtener seguidores de un usuario (GET /:id/followers)
const getFollowers = async (req, res) => {
  try {
    const followersList = await FollowUp.find({ followed: req.params.id })
      .populate('follower', 'nickname name')
      .select('follower -_id');

    const followers = followersList.map(item => item.follower);
    return res.status(200).json(followers);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener los seguidores',
      error: error.message
    });
  }
};

// 7. Obtener usuarios seguidos por un usuario (GET /:id/followed)
const getFolloweds = async (req, res) => {
  try {
    const followedsList = await FollowUp.find({ follower: req.params.id })
      .populate('followed', 'nickname name')
      .select('followed -_id');

    const followeds = followedsList.map(item => item.followed);
    return res.status(200).json(followeds);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener los usuarios seguidos',
      error: error.message
    });
  }
};

// 8. Seguir a un usuario (POST /:followerId/follow/:followedId)
const followUser = async (req, res) => {
  try {
    const { followerId, followedId } = req.params;

    // Los middlewares checkFollowUsersExists y checkFollowRelationExists(false)
    // ya aseguraron la existencia de los 2 usuarios y que no exista relación previa.
    await FollowUp.create({
      follower: followerId,
      followed: followedId
    });

    return res.status(201).json({
      message: 'Siguiendo usuario correctamente'
    });
  } catch (error) {    
    return res.status(500).json({ 
      message: 'Error al seguir al usuario', 
      error: error.message 
    });
  }
};

// 9. Dejar de seguir a un usuario (DELETE /:followerId/unfollow/:followedId)
const unfollowUser = async (req, res) => {
  try {
    // El middleware checkFollowRelationExists(true) cargó la relación en req.followRelation
    await req.followRelation.deleteOne();

    return res.status(200).json({ 
      message: 'Se dejó de seguir al usuario correctamente' 
    });
  } catch (error) {
    return res.status(500).json({ 
      message: 'Error al dejar de seguir al usuario', 
      error: error.message 
    });
  }
};

module.exports = {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getFollowers,
  getFolloweds,
  followUser,
  unfollowUser
};