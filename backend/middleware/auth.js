const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization');
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    // Verify token signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user and check if token matches the one in database
    const user = await User.findById(decoded._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the token matches the one stored in the database
    if (user.token !== token) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token verification failed', error: err.message });
  }
};

module.exports = auth;
