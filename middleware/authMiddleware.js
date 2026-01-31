const authMiddleware = {
  checkRole: (allowedRoles) => {
    return (req, res, next) => {
      const userRole = req.headers['x-user-role'];
      
      if (!userRole) {
        return res.status(401).json({
          success: false,
          message: 'Missing x-user-role header'
        });
      }

      if (!allowedRoles.includes(userRole.toLowerCase())) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role: ${allowedRoles.join(' or ')}`
        });
      }

      // Store user role in request for later use
      req.userRole = userRole.toLowerCase();
      
      next();
    };
  },

  checkUserId: (req, res, next) => {
    const userId = req.headers['x-user-id'];
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing x-user-id header'
      });
    }

    // Validate userId is a number
    if (isNaN(userId)) {
      return res.status(400).json({
        success: false,
        message: 'User ID must be a number'
      });
    }

    req.userId = parseInt(userId);
    next();
  }
};

module.exports = authMiddleware;