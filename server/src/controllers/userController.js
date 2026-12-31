import User from '../models/User.js';
import * as v from '../validators/index.js';
import { AppError, wrap } from '../middleware/error.js';

// emails stay private until a request is accepted
const PUBLIC = 'name college year bio skillsOffered skillsWanted';
const exact = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const updateMe = wrap(async (req, res) => {
  const b = req.body || {};
  Object.assign(req.user, {
    name: v.text(b.name, 'Name', { min: 2, max: 50 }),
    college: v.text(b.college, 'College', { min: 2 }),
    year: v.year(b.year),
    bio: v.text(b.bio ?? '', 'Bio', { min: 0, max: 300 }),
    skillsOffered: v.skills(b.skillsOffered),
    skillsWanted: v.skills(b.skillsWanted),
  });
  await req.user.save();
  res.json(req.user);
});

export const list = wrap(async (req, res) => {
  const { skill, college } = req.query;
  const query = { _id: { $ne: req.user._id } };
  if (skill) query.skillsOffered = v.text(skill, 'Skill', { max: 30 }).toLowerCase();
  if (college) query.college = new RegExp(`^${exact(v.text(college, 'College'))}$`, 'i');
  res.json(await User.find(query).select(PUBLIC).limit(50));
});

export const getOne = wrap(async (req, res) => {
  const user = await User.findById(req.params.id).select(PUBLIC);
  if (!user) throw new AppError(404, 'Student not found');
  res.json(user);
});
