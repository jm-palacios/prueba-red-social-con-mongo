const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  addTagsToPost,
  removeTagFromPost
} = require('../controllers/postControllers');
const validatePost = require('../middlewares/validatePost');
const validateAddTags = require('../middlewares/validateAddTags');
const validateId = require('../middlewares/validateId');
const checkPostExists = require('../middlewares/checkPostExists');
const checkUserExists = require('../middlewares/checkUserExists')

router.get('/', getPosts);
router.get('/:id', 
  validateId, 
  checkPostExists, 
  getPost
);
router.post('/', 
  validatePost, 
  checkUserExists,
  createPost
);
router.put('/:id', 
  validateId, 
  checkPostExists, 
  validatePost, 
  updatePost
);
router.delete('/:id', 
  validateId, 
  checkPostExists, 
  deletePost
);

//Endpoints para la relación N:M con Tags ---

router.post('/:id/tags', 
  validateId, 
  checkPostExists, 
  validateAddTags, 
  addTagsToPost
); 
router.delete('/:id/tags/:tagId', 
  validateId, 
  checkPostExists, 
  removeTagFromPost
);

module.exports = router;