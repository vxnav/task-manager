// A "guard" for routes that need a logged-in user.
// Usage:  router.get('/tasks', requireAuth, handler)

import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export function requireAuth(req, res, next) {
  // The browser sends the token in a header that looks like:
  //   Authorization: Bearer eyJhbGciOi...
  const header = req.headers.authorization || '';

  if (!header.startsWith('Bearer ')) {
    // 401 = "Unauthorized": we don't know who you are.
    return res.status(401).json({ error: 'Please log in' });
  }

  // Cut off the "Bearer " part (7 characters) to get just the token.
  const token = header.slice(7);

  try {
    // verify() checks the signature (proves we issued it) and the expiry time.
    // It throws if the token is fake, tampered with, or expired.
    const payload = jwt.verify(token, config.jwtSecret);

    // Remember who is calling, so later code can use req.user.id.
    // JWT stores the id as text ("sub"), so we turn it back into a number.
    req.user = { id: Number(payload.sub) };
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
