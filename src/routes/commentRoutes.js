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

router.get('/', getComments);
router.get('/:id',
  validateId,
  getComment
);
router.post('/',
  validateComment,
  createComment
);
router.put('/:id',
  validateId,
  validateComment,
  updateComment
);
router.delete('/:id',
  validateId,
  deleteComment
);

module.exports = router;