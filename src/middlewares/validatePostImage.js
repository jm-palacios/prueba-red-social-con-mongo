const postImageSchema = require('../schemas/postImageSchema');

const validatePostImage = (req, res, next) => {
  const { error } = postImageSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      error: error.details[0].message
    });
  }
  next();
};

module.exports = validatePostImage;