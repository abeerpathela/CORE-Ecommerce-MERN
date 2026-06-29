import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true, minlength: 2, maxlength: 40 },
  lastname: { type: String, required: true, trim: true, minlength: 2, maxlength: 40 },
  username: { type: String, required: true, trim: true, unique: true, lowercase: true, minlength: 3, maxlength: 30 },
  email: { type: String, required: true, trim: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  lastLoginAt: Date,
}, { timestamps: true });

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true });

export default mongoose.models.User || mongoose.model('User', userSchema);
