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
const checkCommentExists = require('../middlewares/checkCommentExists');
const validateComment = require('../middlewares/validateComment');

router.get('/', getComments);
router.get('/:id', 
  validateId, 
  checkCommentExists, 
  getComment
);
router.post('/', 
  validateComment, 
  createComment
);
router.put('/:id', 
  validateId, 
  checkCommentExists, 
  validateComment, 
  updateComment
);
router.delete('/:id', 
  validateId, 
  checkCommentExists, 
  deleteComment
);

module.exports = router;