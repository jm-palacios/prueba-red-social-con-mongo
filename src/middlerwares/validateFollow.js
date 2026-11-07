const followIdsSchema = require('../schemas/followIdsShema');  

const validateFollowIds = (req, res, next) => {
  const { error } = followIdsSchema.validate(req.params);

  if (error) {
    return res.status(400).json({
      message: 'Datos inválidos',
      error: error.details[0].message
    });
  }
   
  if (req.params.follower === req.params.followed) {
    return res.status(400).json({
      message: 'Un usuario no puede seguirse a sí mismo'
    });
  }

  next();
};

module.exports = validateFollowIds;