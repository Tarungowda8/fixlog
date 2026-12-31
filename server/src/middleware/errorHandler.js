import { ApiError } from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      message: err.message,
      details: err.details || [],
    });
  }

  // Handle Mongoose duplicate key error (e.g. unique email)
  if (err.code === 11000) {
    return res.status(409).json({
      message: 'Email already in use',
      details: [{ field: 'email', message: 'Email already in use' }],
    });
  }

  console.error('Unexpected error:', err);

  return res.status(500).json({
    message: 'Internal server error',
    details: [],
  });
};