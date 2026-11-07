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


router.get("/", getUsers);
router.get("/:id",
    validateId,    
    getUser
);
router.post("/",
    validateUser,
    createUser
);
router.put("/:id",
    validateId,        
    validateUser,
    updateUser
);
router.delete("/:id",
    validateId,    
    deleteUser
);

//Endpoints para la relación N:M con followerFollowed ---

router.get(
    '/:id/followers',
    validateId,    
    getFollowers
);

router.get(
    '/:id/followeds',
    validateId,    
    getFolloweds
);

router.post(
    '/:followerId/follow/:followedId',
    validateFollow,    
    followUser
);

router.delete(
    '/:followerId/unfollow/:followedId',
    validateFollow,    
    unfollowUser
);

module.exports = router;