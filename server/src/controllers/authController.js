import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

const sendSession = (res, user, status = 200) => {
  const token = jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: '7d' });
  res.cookie('token', token, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.status(status).json({ user });
};

const emailTaken = () =>
  new ApiError(409, 'Email already in use', [{ field: 'email', message: 'Email already in use' }]);

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) throw emailTaken();

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, email, passwordHash });
    sendSession(res, user, 201);
  } catch (err) {
    if (err.code === 11000) throw emailTaken();
    throw err;
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) throw new ApiError(401, 'Invalid email or password');
  sendSession(res, user);
};

export const me = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) throw new ApiError(401, 'Not logged in');
  res.json({ user });
};

export const logout = (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.json({ message: 'Logged out' });
};