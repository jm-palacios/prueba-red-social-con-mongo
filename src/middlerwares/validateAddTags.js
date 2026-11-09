const addTagsSchema = require('../schemas/addTagsSchema');

const validateAddTags = (req, res, next) => {
  const { error, value } = addTagsSchema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      error: error.details[0].message
    });
  }

  req.body = value; // Guarda los datos limpios recortados por Joi
  next();
};

module.exports = validateAddTags;