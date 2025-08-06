import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import cors from 'cors';    
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/v1', authRoutes);
export default app;