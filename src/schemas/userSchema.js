const Joi = require('joi');

const userSchema = Joi.object({
  nickName: Joi.string().max(30).required(),
  name: Joi.string().max(100).allow('', null).optional(),
  password: Joi.string().min(6).required().messages({
  'string.min': 'La contraseña debe tener al menos 6 caracteres',
  'any.required': 'La contraseña es obligatoria'
}) 
});

module.exports = userSchema;