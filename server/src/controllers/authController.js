import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import * as v from '../validators/index.js';
import { AppError, wrap } from '../middleware/error.js';

const session = (user) => {
  const data = user.toObject();
  delete data.passwordHash;
  return { token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }), user: data };
};

export const register = wrap(async (req, res) => {
  const b = req.body || {};
  const password = v.text(b.password, 'Password', { min: 8, max: 72 });
  const user = await User.create({
    name: v.text(b.name, 'Name', { min: 2, max: 50 }),
    email: v.email(b.email),
    college: v.text(b.college, 'College', { min: 2 }),
    passwordHash: await bcrypt.hash(password, 10),
  });
  res.status(201).json(session(user));
});

export const login = wrap(async (req, res) => {
  const b = req.body || {};
  const user = await User.findOne({ email: v.email(b.email) }).select('+passwordHash');
  const password = v.text(b.password, 'Password', { max: 72 });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new AppError(401, 'Wrong email or password');
  res.json(session(user));
});

export const me = (req, res) => res.json(req.user);
