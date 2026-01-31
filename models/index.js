const { sequelize } = require('../config/database');
const Book = require('./Book');
const BorrowLog = require('./BorrowLog');

Book.hasMany(BorrowLog, { foreignKey: 'bookId', onDelete: 'CASCADE' });
BorrowLog.belongsTo(Book, { foreignKey: 'bookId' });

const db = {
  sequelize,
  Sequelize: require('sequelize'),
  Book,
  BorrowLog
};

module.exports = db;