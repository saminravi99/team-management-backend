import cors from 'cors';
import express, { Express } from 'express';
import { globalErrorHandler } from './middleware/globalErrorHandler';
import { notFound } from './middleware/notFound';
import { initializeRoutes } from './routes';

const app: Express = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        /\.vercel\.app$/
    ],
    credentials: true
}));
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
