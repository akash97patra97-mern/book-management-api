import express from 'express';
import morgan from 'morgan';
import bookRoutes from './routes/bookRoutes';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';
import { info } from './utils/logger';

const app = express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));

// Health check endpoint
app.get('/', (req, res) => {
  info('Health check endpoint called');
  res.json({ message: 'API is running' });
});

// Routes
app.use('/books', bookRoutes);

// 404 Handler (Must be after routes)
app.use(notFound);

// Error Handling
app.use(errorHandler);

export default app;