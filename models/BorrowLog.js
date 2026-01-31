const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const BorrowLog = sequelize.define('BorrowLog', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'User ID is required'
      }
    }
  },
  bookId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Book ID is required'
      }
    }
  },
  borrowDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Latitude is required'
      },
      min: -90,
      max: 90
    }
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Longitude is required'
      },
      min: -180,
      max: 180
    }
  }
}, {
  tableName: 'borrow_logs',
  timestamps: true,
  underscored: true,
  charset: 'utf8mb4',
  collate: 'utf8mb4_unicode_ci'
});

module.exports = BorrowLog;