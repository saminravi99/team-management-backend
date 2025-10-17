import { Express } from 'express';
import teamRoutes from './teamRoutes';

interface Route {
    path: string;
    router: any;
}

const routes: Route[] = [
    {
        path: '/api/teams',
        router: teamRoutes,
    },
    // Add more routes here as the application grows
    // {
    //     path: '/api/users',
    //     router: userRoutes,
    // },
];

export const initializeRoutes = (app: Express) => {
    routes.forEach((route) => {
        app.use(route.path, route.router);
    });
};
