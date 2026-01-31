const { Book, BorrowLog } = require('../models');

const bookController = {
  // GET /api/books - Public endpoint
  getAllBooks: async (req, res) => {
    try {
      const books = await Book.findAll({
        attributes: ['id', 'title', 'author', 'stock'],
        order: [['createdAt', 'DESC']]
      });

      res.json({
        success: true,
        count: books.length,
        data: books
      });
    } catch (error) {
      console.error('Error fetching books:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch books',
        error: error.message
      });
    }
  },

  // GET /api/books/:id - Public endpoint
  getBookById: async (req, res) => {
    try {
      const { id } = req.params;
      
      const book = await Book.findByPk(id, {
        attributes: ['id', 'title', 'author', 'stock', 'createdAt', 'updatedAt']
      });

      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      res.json({
        success: true,
        data: book
      });
    } catch (error) {
      console.error('Error fetching book:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch book',
        error: error.message
      });
    }
  },

  // POST /api/books - Admin only
  createBook: async (req, res) => {
    try {
      const { title, author, stock = 0 } = req.body;

      // Create new book
      const book = await Book.create({
        title,
        author,
        stock: parseInt(stock)
      });

      res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: book
      });
    } catch (error) {
      console.error('Error creating book:', error);
      
      // Handle validation errors
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors.map(e => e.message)
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to create book',
        error: error.message
      });
    }
  },

  // PUT /api/books/:id - Admin only
  updateBook: async (req, res) => {
    try {
      const { id } = req.params;
      const { title, author, stock } = req.body;

      const book = await Book.findByPk(id);
      
      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      // Update fields if provided
      if (title !== undefined) book.title = title;
      if (author !== undefined) book.author = author;
      if (stock !== undefined) book.stock = parseInt(stock);

      await book.save();

      res.json({
        success: true,
        message: 'Book updated successfully',
        data: book
      });
    } catch (error) {
      console.error('Error updating book:', error);
      
      if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors.map(e => e.message)
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to update book',
        error: error.message
      });
    }
  },

  // DELETE /api/books/:id - Admin only
  deleteBook: async (req, res) => {
    try {
      const { id } = req.params;

      const book = await Book.findByPk(id);
      
      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Book not found'
        });
      }

      // Check if book has active borrowings
      const activeBorrows = await BorrowLog.count({
        where: { bookId: id }
      });

      if (activeBorrows > 0) {
        return res.status(400).json({
          success: false,
          message: `Cannot delete book. It has ${activeBorrows} active borrowing(s).`
        });
      }

      await book.destroy();

      res.json({
        success: true,
        message: 'Book deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting book:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete book',
        error: error.message
      });
    }
  }
};

module.exports = bookController;