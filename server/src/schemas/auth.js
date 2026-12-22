// Rules describing what valid register/login data looks like.
// zod checks incoming data against these rules and also cleans it up.

import { z } from 'zod';

export const registerSchema = z.object({
  // trim() removes spaces around the text; toLowerCase() makes "A@X.com" and
  // "a@x.com" the same address; email() checks it looks like an email.
  email: z.string().trim().toLowerCase().email('Please enter a valid email'),

  // bcrypt only uses the first 72 characters, so we cap the length there.
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password must be at most 72 characters'),

  // Optional: the user may leave the name out.
  name: z.string().trim().max(100).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email'),
  // For login we only check that something was typed; the real check is
  // comparing it with the stored hash.
  password: z.string().min(1, 'Password is required'),
});
