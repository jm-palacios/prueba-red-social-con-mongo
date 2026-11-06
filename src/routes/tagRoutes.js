const express = require('express');
const router = express.Router();
const {
  getTags,
  getTag,
  createTag,
  updateTag,
  deleteTag
} = require('../controllers/tagControllers');
const validateId = require('../middlewares/validateId');
const checkTagExists = require('../middlewares/checkTagExists');
const validateTag = require('../middlewares/validateTag');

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
  checkTagExists, 
  validateTag, 
  updateTag
)
router.delete('/:id', 
  validateId, 
  checkTagExists, 
  deleteTag
)

module.exports = router;