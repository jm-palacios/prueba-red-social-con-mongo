// src/middlewares/validateId.js
const idSchema = require('../schemas/idSchema');

const validateId = (req, res, next) => {
  // Evaluamos individualmente cada parámetro que venga en la URL (:id, :tagId, etc.)
  for (const paramKey in req.params) {
    const { error } = idSchema.validate({ id: req.params[paramKey] });
    
    if (error) {
      return res.status(400).json({
        message: 'Datos inválidos',
        error: `El parámetro '${paramKey}' debe ser un ID hexadecimal de 24 caracteres`
      });
    }
  }

  next();
};

module.exports = validateId;