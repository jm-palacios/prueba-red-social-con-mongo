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
const { checkTagExists } = require('../middlerwares/checkExists')

router.get('/', getTags)
router.get('/:id',
  validateId,
  checkTagExists,
  getTag
)
router.post('/',
  validateTag,
  createTag
)
router.put('/:id',
  validateId,
  validateTag,
  checkTagExists,
  updateTag
)
router.delete('/:id',
  validateId,
  checkTagExists,
  deleteTag
)

module.exports = router;