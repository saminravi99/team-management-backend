import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import * as teamService from '../services/team.service';
import { catchAsync } from '../utils/catchAsync';
import { sendErrorResponse } from '../utils/sendErrorResponse';
import { sendResponse } from '../utils/sendResponse';

export const getAllTeams = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const teams = await teamService.getAllTeamsFromDB();
        sendResponse(res, StatusCodes.OK, teams);
    }
);

export const getTeamById = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.getTeamByIdFromDB(req.params.id);
        if (!team) {
            return sendErrorResponse(res, StatusCodes.NOT_FOUND, 'Team not found');
        }
        sendResponse(res, StatusCodes.OK, team);
    }
);

export const createTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.createTeamInDB(req.body);
        sendResponse(res, StatusCodes.CREATED, team, 'Team created successfully');
    }
);

export const updateTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.updateTeamInDB(req.params.id, req.body);
        if (!team) {
            return sendErrorResponse(res, StatusCodes.NOT_FOUND, 'Team not found');
        }
        sendResponse(res, StatusCodes.OK, team, 'Team updated successfully');
    }
);

export const deleteTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.deleteTeamFromDB(req.params.id);
        if (!team) {
            return sendErrorResponse(res, StatusCodes.NOT_FOUND, 'Team not found');
        }
        sendResponse(res, StatusCodes.OK, undefined, 'Team deleted successfully');
    }
);

export const updateTeamStatus = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const { id } = req.params;
        const { field, status } = req.body;

        const team = await teamService.updateTeamStatusInDB(id, field, status);

        if (!team) {
            return sendErrorResponse(res, StatusCodes.NOT_FOUND, 'Team not found');
        }

        sendResponse(res, StatusCodes.OK, team, 'Team status saved');
    }
);
