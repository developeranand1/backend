const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');

async function authRequired(req, res, next) {
  try {
    const authHeader = req.headers.authorization; // "Bearer token"
    if (!authHeader) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const [, token] = authHeader.split(' ');
    if (!token) {
      return res.status(401).json({ message: 'Invalid token format' });
    }

    const payload = verifyToken(token);
    const user = await User.findById(payload.id).select('-passwordHash');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('auth error', err);
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

module.exports = { authRequired };
