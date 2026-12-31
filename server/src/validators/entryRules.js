import { body, param } from 'express-validator';

const text = (field, max) =>
  body(field)
    .isString().withMessage(`${field} is required`).bail()
    .trim()
    .notEmpty().withMessage(`${field} is required`)
    .isLength({ max }).withMessage(`${field} can be at most ${max} characters`);

export const entryRules = [
  text('title', 120),
  text('errorText', 5000),
  text('fix', 5000),
  body('cause').optional().isString().isLength({ max: 2000 }).withMessage('cause is too long'),
  body('tags').optional().isArray({ max: 5 }).withMessage('Use up to 5 tags'),
  body('tags.*').isString().bail().trim().notEmpty().isLength({ max: 30 }).withMessage('Invalid tag'),
];

export const matchRules = [text('errorText', 5000)];

export const idRules = [param('id').isMongoId().withMessage('Invalid entry id')];