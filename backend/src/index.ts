import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth';
import apiRoutes from './routes/api';
import stripeRoutes from './routes/stripe';

// Load .env if present but continue with safe defaults if missing
try {
  dotenv.config();
} catch (e) {
  console.warn('No .env file loaded, using safe defaults');
}

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/api', apiRoutes);
app.use('/stripe', stripeRoutes);

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Streamline backend running on port ${port}`);
});


