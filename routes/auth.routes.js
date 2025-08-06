import express from 'express';
import dotenv from 'dotenv';
import { registerUser, loginUser, addFunds, transferFunds, getTransactionHistory } from '../controllers/auth.controller.js';
dotenv.config();    
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/add/funds/:id', addFunds);
router.post('/transfer/funds', transferFunds);
router.get('/transactions/history', getTransactionHistory);

export default router;