const { User } = require('../models');

const checkFollowUsersExists = async (req, res, next) => {
    try {
        const { followerId, followedId } = req.params;

        const follower = await User.findById(followerId);
        const followed = await User.findById(followedId);

        if (!follower) {
            return res.status(404).json({
                message: 'El primer usuario no existe'
            });
        }

        if (!followed) {
            return res.status(404).json({
                message: 'El segundo usuario no existe'
            });
        }

        req.follower = follower;
        req.followed = followed;

        next();
    } catch (error) {
        return res.status(500).json({
            message: 'Error al verificar la existencia de los usuarios'
        });
    }
};

module.exports = checkFollowUsersExists;