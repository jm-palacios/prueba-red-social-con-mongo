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
const validatePost = require('../middlerwares/validatePost');
const validateId = require('../middlerwares/validateId');
const validateAddTags = require('../middlerwares/validateAddTags')
const {
  checkPostExists,
  checkTagsExist,
  checkUserExists,
  checkPostTagRelationExists } = require('../middlerwares/checkExists')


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
  validatePost,
  checkPostExists,
  updatePost
);

router.delete('/:id',
  validateId,
  checkPostExists,  
  deletePost
);

// --- Endpoints para la relación N:M con Tags ---

router.post('/:id/tags',
  validateId,
  validateAddTags,
  checkPostExists,
  checkTagsExist,
  addTagsToPost
);

router.delete('/:id/tags/:tagId',
  validateId,
  checkPostExists,
  checkPostTagRelationExists,
  removeTagFromPost
);

module.exports = router;