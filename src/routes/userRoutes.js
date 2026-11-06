const { Router } = require("express");
const router = Router();
const { 
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    getFollowers,
    getFolloweds, 
    followUser, 
    unfollowUser
    } = require("../controllers/userControllers");
const validateUser = require('../middlewares/validateUser')
const validateId = require('../middlewares/validateId')
const checkUserExists = require('../middlewares/checkUserExists');
const checkFollowUsersExists = require('../middlewares/checkFollowUsersExists');
const validateFollow = require('../middlewares/validateFollow');
const checkFollowRelationExists = require ('../middlewares/checkFollowRelationExists');


router.get("/", getUsers);
router.get("/:id",
    validateId,
    checkUserExists,
    getUser
);
router.post("/",
    validateUser,
    createUser
);
router.put("/:id",
    validateId,    
    checkUserExists,
    validateUser,
    updateUser
);
router.delete("/:id",
    validateId,
    checkUserExists,
    deleteUser
);

//Endpoints para la relación N:M con followerFollowed ---

router.get(
    '/:id/followers',
    validateId,
    checkUserExists,
    getFollowers
);

router.get(
    '/:id/followeds',
    validateId,
    checkUserExists,
    getFolloweds
);

router.post(
    '/:followerId/follow/:followedId',
    validateFollow,
    checkFollowUsersExists,
    checkFollowRelationExists(false),
    followUser
);

router.delete(
    '/:followerId/unfollow/:followedId',
    validateFollow,
    checkFollowUsersExists,
    checkFollowRelationExists(true),
    unfollowUser
);

module.exports = router;