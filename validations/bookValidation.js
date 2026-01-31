const { body, validationResult } = require('express-validator');

const bookValidationRules = () => {
  return [
    body('title')
      .trim()
      .notEmpty().withMessage('Title is required')
      .isLength({ min: 2, max: 255 }).withMessage('Title must be between 2 and 255 characters'),
    
    body('author')
      .trim()
      .notEmpty().withMessage('Author is required')
      .isLength({ min: 2, max: 255 }).withMessage('Author must be between 2 and 255 characters'),
    
    body('stock')
      .optional()
      .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer')
      .custom((value) => {
        if (value < 0) {
          throw new Error('Stock cannot be negative');
        }
        return true;
    })
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  bookValidationRules,
  validate
};