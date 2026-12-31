import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

// Omit passwordHash from JSON responses
userSchema.set('toJSON', {
  transform(doc, ret) {
    if (ret.passwordHash) {
      delete ret.passwordHash;
    }
    return ret;
  },
});

const User = model('User', userSchema);

export default User;