const tagSchema = require('../schemas/tagSchema');

const validateTag = (req, res, next) => {
  const { error } = tagSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      error: error.details[0].message
    });
  }
  next();
};

module.exports = validateTag;