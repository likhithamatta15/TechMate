import { AppError } from '../middleware/error.js';

export function checkSkills(sender, receiver, offered, wanted) {
  if (sender.id === receiver.id) throw new AppError(400, 'You cannot send a request to yourself');
  if (!sender.skillsOffered.includes(offered)) throw new AppError(400, 'Choose a skill you offer');
  if (!receiver.skillsOffered.includes(wanted)) throw new AppError(400, 'Choose a skill they offer');
}
