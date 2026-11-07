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


router.get('/', getPostImages);
router.get('/:id',
  validateId,
  getPostImagen
);
router.post('/',
  validatePostImage,
  createPostImage
);
router.put('/:id',
  validateId,
  validatePostImage,
  updatePostImage
);
router.delete('/:id',
  validateId,
  deletePostImage
);

module.exports = router;