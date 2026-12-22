// Reads settings from the ".env" file (and the environment) in ONE place,
// so the rest of the code never touches process.env directly.

// This line loads the variables from the ".env" file into process.env.
import 'dotenv/config';

// Returns the value of a setting, or stops the server with a clear message
// if it is missing. Failing early is better than a confusing error later.
function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}. Check your .env file.`);
  }
  return value;
}

export const config = {
  // Optional settings have a default after the "||".
  port: Number(process.env.PORT) || 4000,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',

  // Required settings: the server will not start without them.
  databaseUrl: required('DATABASE_URL'),
  jwtSecret: required('JWT_SECRET'),
};
