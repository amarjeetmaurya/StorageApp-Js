// src/middlewares/validateRequest.js
/**
 * Middleware to validate request body against a schema
 * @param {Object} schema - Joi/Zod/Yup schema
 */
export default (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
};
