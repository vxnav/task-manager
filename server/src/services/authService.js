// Business rules for registering and logging in.
// There is NO SQL here: all database work goes through the repository.

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import * as userRepository from '../repositories/userRepository.js';
import { HttpError } from '../middleware/errorHandler.js';

// "Cost" of bcrypt: each +1 doubles the hashing time. 10 is a common balance
// between speed for real users and slowness for password-guessing attackers.
const SALT_ROUNDS = 10;

// Creates a login token (JWT) for a user.
// "subject" is the standard JWT field for "who this token is about".
function signToken(userId) {
  return jwt.sign({}, config.jwtSecret, {
    subject: String(userId),
    expiresIn: config.jwtExpiresIn,
  });
}

export async function register({ email, password, name }) {
  // Hash the password. We store the hash, never the password itself.
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await userRepository.createUser({
    email,
    passwordHash,
    name: name ?? null, // no name given -> store NULL
  });

  // The repository returns null when the email already exists.
  // 409 = "Conflict".
  if (!user) {
    throw new HttpError(409, 'An account with this email already exists');
  }

  return { token: signToken(user.id), user };
}

export async function login({ email, password }) {
  const user = await userRepository.findByEmail(email);

  // compare() hashes the typed password and checks it against the stored hash.
  // "user &&" skips the check when no user was found.
  const passwordMatches = user && (await bcrypt.compare(password, user.passwordHash));

  // Same message whether the email or the password was wrong, so an attacker
  // can't use the response to discover which emails are registered.
  if (!passwordMatches) {
    throw new HttpError(401, 'Invalid email or password');
  }

  return {
    token: signToken(user.id),
    // Send only safe fields: never the password hash.
    user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
  };
}
