// Entry point: starts the server. Run with "npm run dev" or "npm start".

import app from './app.js';
import { config } from './config.js';

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});
