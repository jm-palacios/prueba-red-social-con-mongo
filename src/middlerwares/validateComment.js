const commentSchema = require('../schemas/commentSchema');

const validateComment = (req, res, next) => {
  const { error } = commentSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      error: error.details[0].message
    });
  }
  next();
};

module.exports = validateComment;