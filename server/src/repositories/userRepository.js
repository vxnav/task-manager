// The ONLY place that runs SQL for the "users" table.
// It does no business logic (no password checks, no rules); it just reads
// and writes rows. The service layer decides what to do with the results.

import { pool } from '../db.js';

// Looks up a user by email. Returns the user, or null if there is none.
// This includes the password hash because login needs it to check the password.
export async function findByEmail(email) {
  // $1 is a placeholder: pg fills it in safely, which prevents SQL injection.
  // NEVER build SQL by gluing user input into the string.
  const result = await pool.query(
    'SELECT id, email, password_hash, name, created_at FROM users WHERE email = $1',
    [email]
  );

  const row = result.rows[0];
  if (!row) return null;

  // Convert the database's snake_case names into JavaScript's camelCase,
  // so the rest of the app never has to know how columns are spelled.
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    name: row.name,
    createdAt: row.created_at,
  };
}

// Inserts a new user and returns it (WITHOUT the password hash).
// Returns null if that email is already registered.
export async function createUser({ email, passwordHash, name }) {
  // "ON CONFLICT (email) DO NOTHING" means: if the email already exists, skip
  // the insert instead of throwing an error. In that case no row comes back.
  // This is also safe if two people try to register the same email at once.
  const result = await pool.query(
    `INSERT INTO users (email, password_hash, name)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email, name, created_at`,
    [email, passwordHash, name]
  );

  const row = result.rows[0];
  if (!row) return null; // email was already taken

  return { id: row.id, email: row.email, name: row.name, createdAt: row.created_at };
}
