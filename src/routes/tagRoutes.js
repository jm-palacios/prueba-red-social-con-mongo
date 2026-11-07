const express = require('express');
const router = express.Router();
const {
  getTags,
  getTag,
  createTag,
  updateTag,
  deleteTag
} = require('../controllers/tagControllers');
const validateId = require('../middlerwares/validateId');
const validateTag = require('../middlerwares/validateTag');

router.get('/', getTags)
router.get('/:id',
  validateId,
  getTag
)
router.post('/',
  validateTag,
  createTag
)
router.put('/:id',
  validateId,
  validateTag,
  updateTag
)
router.delete('/:id',
  validateId,
  deleteTag
)

module.exports = router;