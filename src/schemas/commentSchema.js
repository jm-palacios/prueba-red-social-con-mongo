const Joi = require('joi');

// Obtener la fecha límite de los comentarios
const maxMonthsOld = parseInt(process.env.COMMENT_MAX_MONTHS_OLD, 10) || 3;
const fechaLimiteComentario = new Date();
fechaLimiteComentario.setMonth(fechaLimiteComentario.getMonth() - maxMonthsOld);

const commentSchema = Joi.object({
  text: Joi.string().max(150).required(),
  dateComment: Joi.date().default(() => new Date()),
  user: Joi.string().hex().length(24).required().messages({
    'string.base': 'El ID debe ser un texto',
    'string.hex': 'El ID debe ser un formato hexadecimal válido',
    'string.length': 'El ID debe tener exactamente 24 caracteres',
    'any.required': 'El ID es obligatorio'
  }),
  post: Joi.string().hex().length(24).required().messages({
    'string.base': 'El ID debe ser un texto',
    'string.hex': 'El ID debe ser un formato hexadecimal válido',
    'string.length': 'El ID debe tener exactamente 24 caracteres',
    'any.required': 'El ID es obligatorio'
  })
});

module.exports = commentSchema;