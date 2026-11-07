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


router.get('/', getPosts);
router.get('/:id',
  validateId,
  getPost
);
router.post('/',
  validatePost,
  createPost
);
router.put('/:id',
  validateId,
  validatePost,
  updatePost
);
router.delete('/:id',
  validateId,
  deletePost
);

//Endpoints para la relación N:M con Tags ---

/*router.post('/:id/tags', 
  validateId, 
  checkPostExists, 
  validateAddTags, 
  addTagsToPost
); 
router.delete('/:id/tags/:tagId', 
  validateId, 
  checkPostExists, 
  removeTagFromPost
);*/

module.exports = router;