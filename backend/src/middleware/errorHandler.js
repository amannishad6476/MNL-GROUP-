import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, _next) {
  if (err?.name === 'ZodError') {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: err.errors.map((e) => ({
        path: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  if (err?.code === 'P2002') {
    return res.status(409).json({
      success: false,
      error: 'A record with that unique identifier already exists.',
    });
  }

  if (err?.code === 'P2025') {
    return res.status(404).json({
      success: false,
      error: 'Requested record was not found.',
    });
  }

  if (err?.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  const statusCode = err?.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error:
      statusCode >= 500 && env.isProduction
        ? 'Internal server error'
        : err?.message || 'Internal server error',
  });
}
