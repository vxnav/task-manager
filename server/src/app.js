// Builds the Express app: middleware and routes. It does not start listening;
// that happens in index.js (keeping them apart makes testing easier).

import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import authRoutes from './routes/auth.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Only let our React app call this API from a browser.
app.use(cors({ origin: config.clientOrigin }));

// Lets us read JSON request bodies as req.body.
app.use(express.json());

// Simple check to see that the server is alive.
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Everything in routes/auth.js is available under /auth (e.g. /auth/login).
app.use('/auth', authRoutes);

// Must come LAST so it catches errors from everything above.
app.use(errorHandler);

export default app;
