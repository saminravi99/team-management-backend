import { NextFunction, Request, Response } from 'express';
import * as teamService from '../services/team.service';
import { catchAsync } from '../utils/catchAsync';
import { sendErrorResponse } from '../utils/sendErrorResponse';
import { sendResponse } from '../utils/sendResponse';

export const getAllTeams = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const teams = await teamService.getAllTeamsFromDB();
        sendResponse(res, 200, teams);
    }
);

export const getTeamById = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.getTeamByIdFromDB(req.params.id);
        if (!team) {
            return sendErrorResponse(res, 404, 'Team not found');
        }
        sendResponse(res, 200, team);
    }
);

export const createTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.createTeamInDB(req.body);
        sendResponse(res, 201, team, 'Team created successfully');
    }
);

export const updateTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.updateTeamInDB(req.params.id, req.body);
        if (!team) {
            return sendErrorResponse(res, 404, 'Team not found');
        }
        sendResponse(res, 200, team, 'Team updated successfully');
    }
);

export const deleteTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.deleteTeamFromDB(req.params.id);
        if (!team) {
            return sendErrorResponse(res, 404, 'Team not found');
        }
        sendResponse(res, 200, undefined, 'Team deleted successfully');
    }
);

export const updateTeamStatus = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const { id } = req.params;
        const { field, status } = req.body;

        const team = await teamService.updateTeamStatusInDB(id, field, status);

        if (!team) {
            return sendErrorResponse(res, 404, 'Team not found');
        }

        sendResponse(res, 200, team, 'Team status saved');
    }
);
