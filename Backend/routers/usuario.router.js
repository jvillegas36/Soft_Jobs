import {Router} from 'express';
import { getUser, registerUser } from '../src/controllers/usuarioController.js';
import { verifyToken } from '../middleware/verifyToken.middleware.js';

const router = Router()

router.get('/usuarios', verifyToken, getUser);

router.post('/usuarios', registerUser)

export default router