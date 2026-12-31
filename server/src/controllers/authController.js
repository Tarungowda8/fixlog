import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

const SALT_ROUNDS = 10;

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // Check for duplicate email
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, 'Email already in use', [
      { field: 'email', message: 'Email already in use' },
    ]);
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  // Create user
  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  // Generate JWT
  const token = jwt.sign(
    { id: user._id.toString() },
    env.jwtSecret,
    { expiresIn: '7d' }
  );

  // Set httpOnly, sameSite cookie
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.status(201).json({
    user: user.toJSON(),
  });
};