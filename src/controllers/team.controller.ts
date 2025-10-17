import { NextFunction, Request, Response } from 'express';
import * as teamService from '../services/team.service';
import { catchAsync } from '../utils/catchAsync';

export const getAllTeams = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const teams = await teamService.getAllTeamsFromDB();
        res.json({
            success: true,
            data: teams,
        });
    }
);

export const getTeamById = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.getTeamByIdFromDB(req.params.id);
        if (!team) {
            return res.status(404).json({
                success: false,
                message: 'Team not found',
            });
        }
        res.json({
            success: true,
            data: team,
        });
    }
);

export const createTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.createTeamInDB(req.body);
        res.status(201).json({
            success: true,
            data: team,
            message: 'Team created successfully',
        });
    }
);

export const updateTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.updateTeamInDB(req.params.id, req.body);
        if (!team) {
            return res.status(404).json({
                success: false,
                message: 'Team not found',
            });
        }
        res.json({
            success: true,
            data: team,
            message: 'Team updated successfully',
        });
    }
);

export const deleteTeam = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const team = await teamService.deleteTeamFromDB(req.params.id);
        if (!team) {
            return res.status(404).json({
                success: false,
                message: 'Team not found',
            });
        }
        res.json({
            success: true,
            message: 'Team deleted successfully',
        });
    }
);

export const updateTeamStatus = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const { id } = req.params;
        const { field, status } = req.body;

        const team = await teamService.updateTeamStatusInDB(id, field, status);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: 'Team not found',
            });
        }

        res.json({
            success: true,
            data: team,
            message: 'Team status saved',
        });
    }
);
