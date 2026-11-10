const express = require('express');
const router = express.Router();
const {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment
} = require('../controllers/commentControllers');
const validateId = require('../middlerwares/validateId');
const validateComment = require('../middlerwares/validateComment');
const { 
  checkCommentExists, 
  checkUserExists, 
  checkPostExists 
} = require('../middlerwares/checkExists');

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
  createComment
);
router.put('/:id',
  validateId,
  validateComment,
  checkCommentExists,
  updateComment
);
router.delete('/:id',
  validateId,
  checkCommentExists,
  deleteComment
);

module.exports = router;