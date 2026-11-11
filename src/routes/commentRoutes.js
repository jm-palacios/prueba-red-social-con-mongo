const express = require('express');
const router = express.Router();
const {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment
} = require('../controllers/commentControllers');
const validateId = require('../middlewares/validateId');
const validateComment = require('../middlewares/validateComment');
const {deleteCache} = require('../middlewares/checkRedis');
const { 
  checkCommentExists, 
  checkUserExists, 
  checkPostExists 
} = require('../middlewares/checkExists');

router.get('/', getComments);
router.get('/:id',
  validateId,
  checkCommentExists,
  getComment
);
router.post('/',
  validateComment,
  checkUserExists,
  checkPostExists,
  deleteCache,
  createComment
);
router.put('/:id',
  validateId,
  validateComment,
  checkCommentExists,
  deleteCache,
  updateComment
);
router.delete('/:id',
  validateId,
  checkCommentExists,
  deleteCache,
  deleteComment
);

module.exports = router;