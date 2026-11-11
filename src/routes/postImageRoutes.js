const express = require('express');
const router = express.Router();
const {
  getPostImages,
  getPostImage,
  createPostImage,
  updatePostImage,
  deletePostImage
} = require('../controllers/postImageControllers');
const validateId = require('../middlewares/validateId');
const validatePostImage = require('../middlewares/validatePostImage');
const { deleteCache } = require('../middlewares/checkRedis');
const {checkPostImageExists, checkPostExists} = require('../middlewares/checkExists')


router.get('/', getPostImages);
router.get('/:id',
  validateId,
  checkPostImageExists,
  getPostImage
);
router.post('/',
  validatePostImage,
  checkPostExists,
  deleteCache,
  createPostImage
);
router.put('/:id',
  validateId,
  validatePostImage,
  checkPostImageExists,
  deleteCache,
  updatePostImage
);
router.delete('/:id',
  validateId,
  checkPostImageExists,
  deleteCache,
  deletePostImage
);

module.exports = router;