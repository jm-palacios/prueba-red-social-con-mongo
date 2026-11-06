const express = require('express');
const router = express.Router(); 
const {
  getPostImages,
  getPost,
  createPostImage,
  updatePostImage,
  deletePostImage
} = require('../controllers/postImageControllers'); 
const validateId = require('../middlewares/validateId');
const checkPostImageExists = require('../middlewares/checkPostImageExists');
const validatePostImage = require('../middlewares/validatePostImage');
const checkPostExists = require('../middlewares/checkPostExists')

router.get('/', getPostImages); 
router.get('/:id', 
  validateId, 
  checkPostImageExists, 
  getPost
); 
router.post('/', 
  validatePostImage, 
  checkPostExists,
  createPostImage
); 
router.put('/:id', 
  validateId, 
  checkPostImageExists, 
  validatePostImage, 
  updatePostImage
); 
router.delete('/:id', 
  validateId, 
  checkPostImageExists, 
  deletePostImage
);

module.exports = router;