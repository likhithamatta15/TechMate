import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true, select: false },
  college: { type: String, required: true },
  year: { type: Number, min: 1, max: 5 },
  bio: { type: String, default: '' },
  skillsOffered: [String],
  skillsWanted: [String],
}, { timestamps: true });

export default mongoose.model('User', userSchema);
