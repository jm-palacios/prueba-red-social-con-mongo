const Joi = require('joi');

const idSchema = Joi.object({
  id: Joi.string().hex().length(24).required().messages({
    'string.base': 'El ID debe ser un texto',
    'string.hex': 'El ID debe ser un formato hexadecimal válido',
    'string.length': 'El ID debe tener exactamente 24 caracteres',
    'any.required': 'El ID es obligatorio'
  })
}).unknown(true);

module.exports = idSchema;