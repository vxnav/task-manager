// Middleware = a function that runs on a request BEFORE the route's main code.
// This one checks the request body against a zod schema.

// Usage in a route:  router.post('/login', validate(loginSchema), handler)
export function validate(schema) {
  return (req, res, next) => {
    // safeParse never throws; it tells us whether the data was valid.
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // 400 = "Bad Request": the client sent something we can't accept.
      return res.status(400).json({
        error: 'Validation failed',
        details: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
    }

    // Replace the body with the cleaned-up version (trimmed, lowercased, ...).
    req.body = result.data;
    next(); // data is fine, continue to the route's main code
  };
}
