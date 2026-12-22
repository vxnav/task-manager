// One central place that turns errors into clean JSON responses.

// An error that carries an HTTP status code. Services throw this when
// something is the client's fault, e.g. throw new HttpError(401, 'Bad login').
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Express recognises an error handler by its 4 parameters (err, req, res, next).
// Any error thrown in a route (or passed to next(err)) ends up here.
export function errorHandler(err, req, res, next) {
  // Errors we threw on purpose: send their status and message.
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  // The client sent a body that isn't valid JSON.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }

  // Anything else is an unexpected bug. Log the details for ourselves, but
  // send the client a vague message so we don't leak internals.
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
}
