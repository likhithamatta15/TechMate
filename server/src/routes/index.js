import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import * as a from '../controllers/authController.js';
import * as u from '../controllers/userController.js';
import * as r from '../controllers/requestController.js';

const router = Router();
router.post('/auth/register', a.register);
router.post('/auth/login', a.login);
router.use(auth); // everything below needs a token
router.get('/auth/me', a.me);
router.put('/users/me', u.updateMe);
router.get('/users', u.list);
router.get('/users/demand', u.demand);
router.get('/users/:id', u.getOne);
router.post('/requests', r.create);
router.get('/requests', r.mine);
router.patch('/requests/:id', r.respond);
router.delete('/requests/:id', r.cancel);
router.post('/requests/:id/goals', r.addGoal);
router.patch('/requests/:id/goals/:goalId', r.tickGoal);
export default router;
