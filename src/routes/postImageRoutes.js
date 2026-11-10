const express = require('express');
const router = express.Router();
const {
  getPostImages,
  getPostImagen,
  createPostImage,
  updatePostImage,
  deletePostImage
} = require('../controllers/postImageControllers');
const validateId = require('../middlerwares/validateId');
const validatePostImage = require('../middlerwares/validatePostImage');
const {checkPostImageExists, checkPostExists} = require('../middlerwares/checkExists')


router.get('/', getPostImages);
router.get('/:id',
  validateId,
  checkPostImageExists,
  getPostImagen
);
router.post('/',
  validatePostImage,
  checkPostExists,
  createPostImage
);
router.put('/:id',
  validateId,
  validatePostImage,
  checkPostImageExists,
  updatePostImage
);
router.delete('/:id',
  validateId,
  checkPostImageExists,
  deletePostImage
);

module.exports = router;