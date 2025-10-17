import express, { Express } from 'express';
import cors from 'cors';
import { initializeRoutes } from './routes';
import { globalErrorHandler } from './middleware/globalErrorHandler';
import { notFound } from './middleware/notFound';

const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
    res.json({ message: 'Team Management API' });
});

// Initialize all routes
initializeRoutes(app);

// Error handling middleware
app.use(notFound);
app.use(globalErrorHandler);

export default app;
