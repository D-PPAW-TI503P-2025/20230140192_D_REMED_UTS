const { Book, BorrowLog } = require('../models');

const borrowController = {
  // POST /api/borrow - User only
  borrowBook: async (req, res) => {
    const transaction = await Book.sequelize.transaction();
    
    try {
      const { bookId, latitude, longitude } = req.body;
      const userId = req.userId;

      // Validate bookId
      if (!bookId || isNaN(bookId)) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          message: 'Valid bookId is required'
        });
      }

      // Validate coordinates
      if (latitude === undefined || longitude === undefined) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          message: 'Latitude and longitude are required'
        });
      }

      // Check if book exists
      const book = await Book.findByPk(bookId, { transaction });
      
      if (!book) {
        await transaction.rollback();
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      // Check if book is available
      if (book.stock <= 0) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          message: 'Book is not available for borrowing'
        });
      }

      // Create borrow log
      const borrowLog = await BorrowLog.create({
        userId,
        bookId,
        latitude,
        longitude,
        borrowDate: new Date()
      }, { transaction });

      // Decrease book stock
      book.stock -= 1;
      await book.save({ transaction });

      // Commit transaction
      await transaction.commit();

      res.status(201).json({
        success: true,
        message: 'Book borrowed successfully',
        data: {
          borrowId: borrowLog.id,
          book: {
            id: book.id,
            title: book.title,
            author: book.author
          },
          borrowDate: borrowLog.borrowDate,
          location: {
            latitude: parseFloat(borrowLog.latitude),
            longitude: parseFloat(borrowLog.longitude)
          }
        }
      });

    } catch (error) {
      // Rollback transaction on error
      if (transaction) await transaction.rollback();
      
      console.error('Error borrowing book:', error);
      
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors.map(e => e.message)
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to borrow book',
        error: error.message
      });
    }
  },

  // GET /api/borrow/user/:userId - Get borrow history for a user
  getUserBorrowHistory: async (req, res) => {
    try {
      const { userId } = req.params;

      const borrowLogs = await BorrowLog.findAll({
        where: { userId: parseInt(userId) },
        include: [{
          model: Book,
          attributes: ['id', 'title', 'author']
        }],
        order: [['borrowDate', 'DESC']],
        attributes: ['id', 'bookId', 'borrowDate', 'latitude', 'longitude']
      });

      res.json({
        success: true,
        count: borrowLogs.length,
        data: borrowLogs.map(log => ({
          id: log.id,
          book: {
            id: log.Book.id,
            title: log.Book.title,
            author: log.Book.author
          },
          borrowDate: log.borrowDate,
          location: {
            latitude: parseFloat(log.latitude),
            longitude: parseFloat(log.longitude)
          }
        }))
      });
    } catch (error) {
      console.error('Error fetching borrow history:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch borrow history',
        error: error.message
      });
    }
  }
};

module.exports = borrowController;