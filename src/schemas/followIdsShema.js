const Joi = require('joi');

const followIdsSchema = Joi.object({
  followerId: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      'string.base': 'El ID del seguidor debe ser un texto',
      'string.hex': 'El ID del seguidor debe tener un formato hexadecimal válido',
      'string.length': 'El ID del seguidor debe tener exactamente 24 caracteres',
      'any.required': 'El ID del seguidor es obligatorio'
    }),
  followedId: Joi.string()
    .hex()
    .length(24)
    .required()
    .invalid(Joi.ref('followerId')) // 👈 Evita que el ID del seguido sea igual al seguidor
    .messages({
      'string.base': 'El ID del usuario seguido debe ser un texto',
      'string.hex': 'El ID del usuario seguido debe tener un formato hexadecimal válido',
      'string.length': 'El ID del usuario seguido debe tener exactamente 24 caracteres',
      'any.required': 'El ID del usuario seguido es obligatorio',
      'any.invalid': 'Un usuario no puede seguirse a sí mismo' // 👈 Mensaje 400
    })
});

module.exports = followIdsSchema;