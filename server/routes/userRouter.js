import express from 'express'
import { checkAuth, login, signUp } from '../controllers/userController.js';
import { protectedRoute } from '../middleware/auth.js';

const userRouter = express.Router();

userRouter.post('/login',login);
userRouter.post('/signup',signUp);
userRouter.get('/check',protectedRoute,checkAuth);

export default userRouter;