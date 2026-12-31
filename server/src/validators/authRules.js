import { body } from 'express-validator';

const email = body('email').trim().isEmail().withMessage('Enter a valid email').toLowerCase();

export const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  email,
  body('password')
    .isString()
    .isLength({ min: 8, max: 72 })
    .withMessage('Password must be 8 to 72 characters'),
];

export const loginRules = [
  email,
  body('password').isString().notEmpty().withMessage('Password is required'),
];