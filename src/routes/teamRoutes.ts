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
import { teamSchema } from '../schemas/teamSchema';

const router = Router();

router.get('/', getAllTeams);
router.get('/:id', getTeamById);
router.post('/', validateRequest(teamSchema), createTeam);
router.put('/:id', validateRequest(teamSchema), updateTeam);
router.patch('/:id/status', updateTeamStatus);
router.delete('/:id', deleteTeam);

export default router;
