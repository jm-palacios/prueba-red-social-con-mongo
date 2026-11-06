const Joi = require('joi');

const postImageSchema = Joi.object({
  url: Joi.string().required(),
  postId: Joi.number().integer().positive().required()
});

module.exports = postImageSchema;