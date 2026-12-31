export class AppError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === 11000) { status = 409; message = 'This already exists'; }
  if (err.name === 'CastError') { status = 400; message = 'Invalid id'; }
  if (status >= 500) { console.error(err); message = 'Something went wrong'; }
  res.status(status).json({ message });
}
