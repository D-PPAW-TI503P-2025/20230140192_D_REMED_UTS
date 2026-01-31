const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const authMiddleware = require('../middleware/authMiddleware');
const { bookValidationRules, validate } = require('../validations/bookValidation');

// Public routes
router.get('/', bookController.getAllBooks);
router.get('/:id', bookController.getBookById);

// Admin routes
router.post(
  '/',
  authMiddleware.checkRole(['admin']),
  bookValidationRules(),
  validate,
  bookController.createBook
);

router.put(
  '/:id',
  authMiddleware.checkRole(['admin']),
  bookValidationRules(),
  validate,
  bookController.updateBook
);

router.delete(
  '/:id',
  authMiddleware.checkRole(['admin']),
  bookController.deleteBook
);

module.exports = router;