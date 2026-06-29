export const asyncHandler = (handler) => (request, response, next) =>
  Promise.resolve(handler(request, response, next)).catch(next);

export function notFound(request, response, next) {
  const error = new Error(`Route not found: ${request.method} ${request.originalUrl}`);
  error.status = 404;
  next(error);
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error);
  const status = error.status || (error.name === 'ValidationError' ? 400 : 500);
  const message = status === 500 && process.env.NODE_ENV === 'production'
    ? 'An unexpected error occurred'
    : error.message;

  if (status >= 500) console.error(error);
  response.status(status).json({
    message,
    ...(process.env.NODE_ENV !== 'production' && error.details ? { details: error.details } : {}),
  });
}
