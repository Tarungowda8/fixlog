import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export const requireAuth = (req, res, next) => {
  try {
    const { id } = jwt.verify(req.cookies.token, env.jwtSecret);
    req.userId = id;
    next();
  } catch {
    next(new ApiError(401, 'Not logged in'));
  }
};