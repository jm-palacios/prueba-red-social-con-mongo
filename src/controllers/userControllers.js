const { User, Post, Comment, FollowerFollowed, } = require("../models");

const getUsers = async (req, res) => {
  try {
    const data = await User.findAll({
      attributes: ['id', 'nickName', 'name'],
      include: [
        {
          model: Post,
          as: 'posts',
          attributes: ['description', 'datePost']
        },
        {
          model: Comment,
          as: 'comments',
          attributes: ['text', 'dateComment']
        }
      ]
    });

    res.status(200).json(data);
  } catch (error) {
    console.error("Error:", error.message);
    console.error("Detalle:", error.parent?.message);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

const getUser = async (req, res) => {
  res.status(200).json(req.user);
};

const createUser = async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json({ message: 'Usuario creado con exito!!!', newUser });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario' });
  }
};

const updateUser = async (req, res) => {
  try {
    await req.user.update(req.body)
    res.status(200).json({ message: 'Usuario modificado con exito!!!', user: req.user })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el usuario' })
  }
}

const deleteUser = async (req, res) => {
  try {
    await req.user.destroy()
    res.status(200).json({ message: 'Usuario eliminado con exito!!!' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario' })
  }
};

// Asociar seguidores y seguidos

const getFollowers = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: [{
                model: User,
                as: 'followers',
                attributes: ['id', 'nickName', 'name'],
                through: { attributes: [] }
            }]
        });

        return res.status(200).json(user.followers);
    } catch (error) {
        return res.status(500).json({
            message: 'Error al obtener los seguidores'
        });
    }
};

const getFolloweds = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: [{
                model: User,
                as: 'followeds',
                attributes: ['id', 'nickName', 'name'],
                through: { attributes: [] }
            }]
        });

        return res.status(200).json(user.followeds);
    } catch (error) {
        return res.status(500).json({
            message: 'Error al obtener los usuarios seguidos'
        });
    }
};

const followUser = async (req, res) => {
    try {
        const { followerId, followedId } = req.params;

        await FollowerFollowed.create({
            followerId,
            followedId
        });

        return res.status(201).json({
            message: 'Siguiendo usuario correctamente'
        });
      } catch (error) {
          return res.status(500).json({
              message: 'Error al seguir al usuario'
        });
    }
};

const unfollowUser = async (req, res) => {
    try {
        const { followerId, followedId } = req.params;

        await FollowerFollowed.destroy({
            where: { followerId, followedId }
        });

        return res.status(200).json({
            message: 'Se dejó de seguir al usuario correctamente'
        });
      } catch (error) {
          return res.status(500).json({
              message: 'Error al dejar de seguir al usuario'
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
}