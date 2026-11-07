const Joi = require('joi');

const followIdsSchema = Joi.object({
  follower: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      'string.base': 'El ID del seguidor debe ser un texto',
      'string.hex': 'El ID del seguidor debe tener un formato hexadecimal válido',
      'string.length': 'El ID del seguidor debe tener exactamente 24 caracteres',
      'any.required': 'El ID del seguidor es obligatorio'
    }),

  followed: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      'string.base': 'El ID del usuario seguido debe ser un texto',
      'string.hex': 'El ID del usuario seguido debe tener un formato hexadecimal válido',
      'string.length': 'El ID del usuario seguido debe tener exactamente 24 caracteres',
      'any.required': 'El ID del usuario seguido es obligatorio'
    })
});

module.exports = followIdsSchema;