const Joi = require('joi');

// Obtener la fecha límite de los comentarios
const maxMonthsOld = parseInt(process.env.COMMENT_MAX_MONTHS_OLD, 10) || 3;
const fechaLimiteComentario = new Date();
fechaLimiteComentario.setMonth(fechaLimiteComentario.getMonth() - maxMonthsOld);

const commentSchema = Joi.object({
  text: Joi.string().max(150).required(),
  dateComment: Joi.date().default(() => new Date()),
  userId: Joi.number().integer().positive().required(),
  postId: Joi.number().integer().positive().required()
});

module.exports = commentSchema;