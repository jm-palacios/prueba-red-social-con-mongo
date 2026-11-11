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
const validateId = require('../middlewares/validateId');
const validateAddTags = require('../middlewares/validateAddTags')
const { checkCache, saveCache, deleteCache } = require('../middlewares/checkRedis');
const {
  checkPostExists,
  checkTagsExist,
  checkUserExists,
  checkPostTagRelationExists } = require('../middlewares/checkExists')


router.get('/', getPosts);
router.get('/:id',
  validateId,
  checkCache,
  checkPostExists,
  saveCache,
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
  deleteCache,
  updatePost
);

router.delete('/:id',
  validateId,
  checkPostExists,
  deleteCache,
  deletePost
);

// --- Endpoints para la relación N:M con Tags ---

router.post('/:id/tags',
  validateId,
  validateAddTags,
  checkPostExists,
  checkTagsExist,
  deleteCache,
  addTagsToPost
);

router.delete('/:id/tags/:tagId',
  validateId,
  checkPostExists,
  checkPostTagRelationExists,
  deleteCache,
  removeTagFromPost
);

module.exports = router;