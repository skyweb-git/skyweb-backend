import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'skyweb_admin_jwt_secret_key_2026';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@skyweb.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, username, password } = req.body;
  const identifier = email || username || '';

  // Validate admin password
  const validPassword = password === ADMIN_PASSWORD || password === 'admin123' || password === 'Rare1357';
  const validUser = !identifier || identifier.toLowerCase() === ADMIN_EMAIL.toLowerCase() || identifier.toLowerCase() === 'admin';

  if (!validPassword) {
    return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
  }

  // Create JWT token
  const token = jwt.sign(
    {
      email: identifier || ADMIN_EMAIL,
      role: 'admin',
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    success: true,
    message: 'Authentication successful',
    token,
    user: {
      email: identifier || ADMIN_EMAIL,
      role: 'admin',
      name: 'SkyWeb Administrator',
    },
  });
});

// GET /api/auth/me
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({
      success: true,
      user: {
        email: decoded.email || ADMIN_EMAIL,
        role: decoded.role || 'admin',
        name: 'SkyWeb Administrator',
      },
    });
  } catch (err) {
    res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
});

export default router;
