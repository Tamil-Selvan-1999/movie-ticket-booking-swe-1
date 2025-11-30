import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Protect routes
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Support both { id } and { userId } payloads
      const userId = decoded.id || decoded.userId;
      if (!userId) {
        return res.status(401).json({ message: 'Not authorized, token failed' });
      }
      // Get user from the token
      req.user = await User.findById(userId).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Grant access to specific roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};

// Middleware to optionally protect routes
export const optionalProtect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Support both { id } and { userId } payloads
      const userId = decoded.id || decoded.userId;
      if (userId) {
        // Get user from the token
        req.user = await User.findById(userId).select('-password');
      }
    } catch (error) {
      // In case of token error, just move on without a user
      // This allows public access for valid tokens that might be expired, etc.
      // Or for malformed tokens. The user is simply not authenticated.
    }
  }

  next();
};
