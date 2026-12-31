import { AppError } from '../middleware/error.js';

export function text(value, field, { min = 1, max = 100 } = {}) {
  if (typeof value !== 'string') throw new AppError(400, `${field} is required`);
  const v = value.trim();
  if (v.length < min || v.length > max) throw new AppError(400, `${field} must be ${min}-${max} characters`);
  return v;
}

export function email(value) {
  const v = text(value, 'Email').toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new AppError(400, 'Email is not valid');
  return v;
}

export function skills(value) {
  if (!Array.isArray(value) || value.length > 10) throw new AppError(400, 'Skills must be a list of up to 10');
  return [...new Set(value.map((s) => text(s, 'Skill', { max: 30 }).toLowerCase()))];
}

export function year(value) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 5) throw new AppError(400, 'Year must be 1-5');
  return n;
}
