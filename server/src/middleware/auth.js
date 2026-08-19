import { User } from '../models/index.js';

/**
 * Middleware to require authentication.
 * For now, this is a mock implementation that expects 'x-user-id' header.
 * Once JWT login is implemented, this should parse the Authorization header.
 */
export const requireAuth = async (req, res, next) => {
  try {
    // MOCK IMPLEMENTATION: Read user ID from header
    const userId = req.headers['x-user-id'];
    
    if (!userId) {
      return res.status(401).json({ error: 'Authentication required. Missing x-user-id header.' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: 'Invalid user.' });
    }

    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ error: 'User account is not active.' });
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth Error:', error);
    res.status(500).json({ error: 'Internal server error during authentication.' });
  }
};

/**
 * Middleware factory to require specific roles.
 * @param {string[]} allowedRoles - Array of roles allowed to access the route.
 */
export const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: Insufficient role permissions.' });
    }

    next();
  };
};
