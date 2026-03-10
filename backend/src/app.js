import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/users.js';
import articleRoutes from './routes/articles.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config();

const app = express();
const { ALLOWED_ORIGIN = 'http://localhost:5173' } = process.env;

app.use(cors({ origin: ALLOWED_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use(userRoutes);
app.use(articleRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use(errorHandler);

export default app;
