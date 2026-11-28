// Server-side admin guard. Set ADMIN_API_KEY in the backend environment (Render).
// The admin dashboard sends it in the `x-admin-key` header.
const crypto = require('crypto');

module.exports = function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    return res.status(503).json({ message: 'Admin access is not configured.' });
  }
  const provided = req.get('x-admin-key') || '';
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
};
