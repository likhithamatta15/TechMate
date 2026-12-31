import SwapRequest from '../models/SwapRequest.js';
import User from '../models/User.js';
import * as v from '../validators/index.js';
import { checkSkills } from '../services/swapRules.js';
import { AppError, wrap } from '../middleware/error.js';

export const create = wrap(async (req, res) => {
  const b = req.body || {};
  const to = await User.findById(v.text(b.to, 'Student'));
  if (!to) throw new AppError(404, 'Student not found');
  const offeredSkill = v.text(b.offeredSkill, 'Offered skill', { max: 30 });
  const wantedSkill = v.text(b.wantedSkill, 'Wanted skill', { max: 30 });
  checkSkills(req.user, to, offeredSkill, wantedSkill);
  const message = v.text(b.message ?? '', 'Message', { min: 0, max: 300 });
  res.status(201).json(await SwapRequest.create({ from: req.user.id, to: to.id, offeredSkill, wantedSkill, message }));
});

export const mine = wrap(async (req, res) => {
  const items = await SwapRequest.find({ $or: [{ from: req.user.id }, { to: req.user.id }] })
    .populate('from to', 'name college email').sort('-createdAt').lean();
  for (const r of items) if (r.status !== 'accepted') { delete r.from?.email; delete r.to?.email; }
  res.json(items);
});

export const respond = wrap(async (req, res) => {
  const { status } = req.body || {};
  if (!['accepted', 'rejected'].includes(status)) throw new AppError(400, 'Status must be accepted or rejected');
  const item = await SwapRequest.findOneAndUpdate(
    { _id: req.params.id, to: req.user.id, status: 'pending' }, { status }, { new: true });
  if (!item) throw new AppError(404, 'Pending request not found');
  res.json(item);
});

export const cancel = wrap(async (req, res) => {
  const item = await SwapRequest.findOneAndDelete({ _id: req.params.id, from: req.user.id, status: 'pending' });
  if (!item) throw new AppError(404, 'Pending request not found');
  res.status(204).end();
});
