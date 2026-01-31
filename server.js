const express = require('express');
const cors = require('cors');
const { connectDatabase } = require('./config/database');
const bookRoutes = require('./routes/books');
const borrowRoutes = require('./routes/borrow');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDatabase();

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Library Management API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 API documentation:`);
  console.log(`   Public: GET /api/books`);
  console.log(`   Public: GET /api/books/:id`);
  console.log(`   Admin: POST /api/books (x-user-role: admin)`);
  console.log(`   Admin: PUT /api/books/:id (x-user-role: admin)`);
  console.log(`   Admin: DELETE /api/books/:id (x-user-role: admin)`);
  console.log(`   User: POST /api/borrow (x-user-role: user, x-user-id: [id])`);
});

module.exports = app;