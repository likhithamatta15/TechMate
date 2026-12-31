import mongoose from 'mongoose';

const ref = { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true };
const goalSchema = new mongoose.Schema({
  text: { type: String, required: true },
  learner: ref,
  done: { type: Boolean, default: false },
});

const schema = new mongoose.Schema({
  from: ref,
  to: ref,
  offeredSkill: { type: String, required: true },
  wantedSkill: { type: String, required: true },
  message: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'completed'], default: 'pending' },
  goals: { type: [goalSchema], default: [] },
}, { timestamps: true });

// only one pending request from the same sender to the same person
schema.index({ from: 1, to: 1 }, { unique: true, partialFilterExpression: { status: 'pending' } });

export default mongoose.model('SwapRequest', schema);
