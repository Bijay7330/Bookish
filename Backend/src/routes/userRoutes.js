import express from 'express'
import { login, register } from '../controllers/userController.js';

const router = express.Router();

router.post('/SignIn',register)
router.post('/Login',login)

export default router;