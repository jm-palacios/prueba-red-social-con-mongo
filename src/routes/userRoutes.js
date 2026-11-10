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
const validateUser = require('../middlerwares/validateUser')
const validateId = require('../middlerwares/validateId')
const validateFollow = require('../middlerwares/validateFollow')
const {
    checkUserExists,
    checkDuplicateNickname,
    checkFollowUsersExists,
    checkFollowRelationExists
} = require('../middlerwares/checkExists')


router.get("/", getUsers);
router.get("/:id",
    validateId,
    checkUserExists,
    getUser
);
router.post("/",
    validateUser,
    checkDuplicateNickname,
    createUser
);
router.put("/:id",
    validateId,    
    validateUser,
    checkUserExists,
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