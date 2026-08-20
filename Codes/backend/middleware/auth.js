import jwt from "jsonwebtoken"
import { User } from '../models/User.js';

// Protect routes
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User no longer exists'
      });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({
        success: false,
        message: 'Please verify your email to access this resource'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    const errorMessages = {
      JsonWebTokenError: 'Invalid token',
      TokenExpiredError: 'Token expired'
    };
    
    return res.status(401).json({
      success: false,
      message: errorMessages[error.name] || 'Not authorized to access this route'
    });
  }
};

// Grant access to specific roles
 export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this route`
      });
    }
    next();
  };
};