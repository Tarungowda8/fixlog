import Entry from '../models/Entry.js';
import { ApiError } from '../utils/ApiError.js';
import { tokenize, similarity } from '../services/matcher.js';

const PAGE_SIZE = 10;
const MIN_SCORE = 0.25;

// Copy only allowed fields, never the whole request body
const pickFields = ({ title, errorText, cause = '', fix, tags = [] }) => ({
  title,
  errorText,
  cause,
  fix,
  tags: [...new Set(tags.map((tag) => tag.toLowerCase()))],
  tokens: tokenize(errorText),
});

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const mine = (req) => ({ _id: req.params.id, owner: req.userId });

const found = (entry) => {
  if (!entry) throw new ApiError(404, 'Entry not found');
  return entry;
};

export const createEntry = async (req, res) => {
  const entry = await Entry.create({ ...pickFields(req.body), owner: req.userId });
  res.status(201).json({ entry });
};

export const listEntries = async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const filter = { owner: req.userId };

  if (req.query.tag) filter.tags = String(req.query.tag).toLowerCase();
  if (req.query.q) {
    const regex = new RegExp(escapeRegex(String(req.query.q)), 'i');
    filter.$or = [{ title: regex }, { errorText: regex }];
  }

  const [entries, total] = await Promise.all([
    Entry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE),
    Entry.countDocuments(filter),
  ]);

  res.json({ entries, page, pages: Math.ceil(total / PAGE_SIZE), total });
};

export const getEntry = async (req, res) => {
  res.json({ entry: found(await Entry.findOne(mine(req))) });
};

export const updateEntry = async (req, res) => {
  const entry = await Entry.findOneAndUpdate(mine(req), pickFields(req.body), {
    new: true,
    runValidators: true,
  });
  res.json({ entry: found(entry) });
};

export const deleteEntry = async (req, res) => {
  found(await Entry.findOneAndDelete(mine(req)));
  res.json({ message: 'Entry deleted' });
};

export const markWorked = async (req, res) => {
  const entry = await Entry.findOneAndUpdate(mine(req), { $inc: { workedCount: 1 } }, { new: true });
  res.json({ entry: found(entry) });
};

export const matchEntries = async (req, res) => {
  const tokens = tokenize(req.body.errorText);
  const entries = await Entry.find({ owner: req.userId });

  const matches = entries
    .map((entry) => ({ entry, score: similarity(tokens, entry.tokens) }))
    .filter((match) => match.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score || b.entry.workedCount - a.entry.workedCount)
    .slice(0, 5)
    .map(({ entry, score }) => ({ entry, score: Math.round(score * 100) }));

  res.json({ matches });
};