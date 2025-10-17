import { Router } from 'express';
import {
    createTeam,
    deleteTeam,
    getAllTeams,
    getTeamById,
    updateTeam,
    updateTeamStatus,
} from '../controllers/team.controller';
import { validateRequest } from '../middleware/validateRequest';
import { teamZodSchema } from '../validations/team.validation';

const router = Router();

router
    .route('/')
    .get(getAllTeams)
    .post(validateRequest(teamZodSchema), createTeam);

router
    .route('/:id')
    .get(getTeamById)
    .put(validateRequest(teamZodSchema), updateTeam)
    .delete(deleteTeam);

router.patch('/:id/status', updateTeamStatus);

export default router;
