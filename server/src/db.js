// Creates the connection to Postgres. Nothing else lives here.

import pg from 'pg';
import { config } from './config.js';

// A "pool" keeps several database connections open and reuses them, which is
// much faster than opening a new connection for every request.
export const pool = new pg.Pool({ connectionString: config.databaseUrl });
