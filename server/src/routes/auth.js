// Defines the auth URLs. Routes stay thin: they receive the request, hand the
// data to the service, and send back the result.

import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { registerSchema, loginSchema } from '../schemas/auth.js';
import * as authService from '../services/authService.js';

const router = Router();

// POST /auth/register
// validate(...) runs first and rejects bad data before our code runs.
// If the service throws, Express (v5) automatically passes the error to the
// error handler, so we don't need try/catch here.
router.post('/register', validate(registerSchema), async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json(result); // 201 = "Created"
});

// POST /auth/login
router.post('/login', validate(loginSchema), async (req, res) => {
  const result = await authService.login(req.body);
  res.json(result);
});

export default router;
