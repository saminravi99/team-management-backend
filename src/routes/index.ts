import { Express } from 'express';
import teamRoutes from './team.routes';

interface Route {
    path: string;
    router: any;
}

const routes: Route[] = [
    {
        path: '/api/teams',
        router: teamRoutes,
    },
];

export const initializeRoutes = (app: Express) => {
    routes.forEach((route) => {
        app.use(route.path, route.router);
    });
};
