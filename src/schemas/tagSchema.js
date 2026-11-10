const Joi = require('joi');

const tagSchema = Joi.object({
  nameTag: Joi.string().max(50).required()
});

module.exports = tagSchema;