import express from 'express';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import { logger } from './middleware/logger';
import { corsMiddleware } from './middleware/cors';

const app = express();
const PORT = process.env.PORT;

app.use(corsMiddleware);

app.use(express.json());
app.use(logger)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
