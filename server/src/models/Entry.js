import mongoose from 'mongoose';

const entrySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    errorText: { type: String, required: true, maxlength: 5000 },
    tokens: [String],
    cause: { type: String, default: '', maxlength: 2000 },
    fix: { type: String, required: true, maxlength: 5000 },
    tags: [String],
    workedCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

entrySchema.set('toJSON', {
  transform(doc, ret) {
    delete ret.tokens;
    return ret;
  },
});

export default mongoose.model('Entry', entrySchema);