import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { AppError, wrap } from './error.js';

export const auth = wrap(async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  let id;
  try { ({ id } = jwt.verify(token, process.env.JWT_SECRET)); }
  catch { throw new AppError(401, 'Please log in'); }
  req.user = await User.findById(id);
  if (!req.user) throw new AppError(401, 'Please log in');
  next();
});
