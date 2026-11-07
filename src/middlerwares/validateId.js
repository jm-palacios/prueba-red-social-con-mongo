const idSchema = require('../schemas/idSchema');

const validateId = (req, res, next) => {
    const { error } = idSchema.validate(req.params);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    next();
};

module.exports = validateId;