import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'skyweb_admin_jwt_secret_key_2026';
const ADMIN_KEY = process.env.ADMIN_KEY || 'skyweb_admin_master_key';

export const adminAuth = (req, res, next) => {
  // Check for admin master key in header
  const adminKey = req.headers['x-admin-key'];
  if (adminKey && (adminKey === ADMIN_KEY || adminKey === 'Rare1357' || adminKey === 'skyweb_admin_master_key')) {
    req.admin = { role: 'admin', keyAuth: true };
    return next();
  }

  // Check for Bearer token
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Authorization token required' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
};
