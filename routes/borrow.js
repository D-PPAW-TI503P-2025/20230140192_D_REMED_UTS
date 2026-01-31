const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const authMiddleware = require('../middleware/authMiddleware');

// User routes
router.post(
  '/',
  authMiddleware.checkRole(['user']),
  authMiddleware.checkUserId,
  borrowController.borrowBook
);

router.get(
  '/user/:userId',
  authMiddleware.checkRole(['user', 'admin']),
  borrowController.getUserBorrowHistory
);

module.exports = router;