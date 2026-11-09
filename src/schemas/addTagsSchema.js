const Joi = require('joi');

const addTagsSchema = Joi.object({
  tagIds: Joi.array()
    .items(
      Joi.string()
        .regex(/^[0-9a-fA-F]{24}$/)
        .message('Cada tagId debe ser un ObjectId válido de MongoDB')
    )
    .min(1) // Obliga a mandar al menos un ID
    .required()
});

module.exports = addTagsSchema;