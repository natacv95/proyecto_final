import { Router } from 'express';
import { getCurrentUser, signin, signup } from '../controllers/users.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.get('/users/me', auth, getCurrentUser);

export default router;
