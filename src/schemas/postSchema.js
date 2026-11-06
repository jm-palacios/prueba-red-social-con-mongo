const Joi = require('joi');

const postSchema = Joi.object({
  description: Joi.string().required(),
  datePost: Joi.date().default(() => new Date()),
  userId: Joi.number().integer().positive().required()
});

module.exports = postSchema;