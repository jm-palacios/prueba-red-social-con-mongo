const { User, FollowUp } = require("../models");

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select(
      '_id nickname name ')
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los usuarios" });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      '_id nickname name '
    )
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
};

const createUser = async (req, res) => {
  try {
    const newUser = new User(req.body)
    await newUser.save()
    res.status(201).json({ message: 'Usuario creado con exito!!!', newUser });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario', error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    )
    if (!user) {
      return res.status(404).json({ message: 'User no encontrado' })
    }
    res.status(200).json({ message: 'Usuario modificado con exito!!!', user })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el usuario' })
  }
}

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params
    const user = await User.findByIdAndDelete(id)
    if (!user) {
      return res.status(404).json({ message: 'User no encontrado' })
    }
    res.status(200).json({ message: 'Usuario eliminado con exito!!!' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario' })
  }
};

// Asociar seguidores y seguidos

const getFollowers = async (req, res) => {
  try {
    const followersList = await FollowUp.find({ followed: req.params.id })
      .populate('follower', 'nickname name')
      .select('follower -_id')
    const followers = followersList.map(item => item.follower)
    return res.status(200).json(followers);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener los seguidores'
    });
  }
};

const getFolloweds = async (req, res) => {
  try {
    const followedsList = await FollowUp.find({ follower: req.params.id })
      .populate('follower', 'nickname name')
      .select('follower -_id')
    const followeds = followedsList.map(item => item.followed)
    return res.status(200).json(followeds);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener los usuarios seguidos'
    });
  }
};

const followUser = async (req, res) => {
  try {
    const { follower, followed } = req.params;
    await FollowUp.create({
      follower,
      followed
    });
    return res.status(201).json({
      message: 'Siguiendo usuario correctamente'
    });
  } catch (error) {
    if (error.code === 11000){
      return res.status(400).json({message: 'Ya sigues a este usuario'})
    }
    return res.status(500).json({message: 'Error al seguir al usuario'})
  }
};

const unfollowUser = async (req, res) => {
  try {
    const { follower, followed } = req.params
    const deleted = await FollowUp.findOneAndDelete({follower, followed})
    if(!deleted){
      return res.status(404).json({message: 'No se encontro la realcion de seguimiento para eliminar'})
    }
    return res.status(200).json({message: 'Se dejó de seguir al usuario correctamente'});
  } catch (error) {
    return res.status(500).json({message: 'Error al dejar de seguir al usuario'});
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
}