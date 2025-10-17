import { Request, Response } from 'express';
import Team from '../models/Team';

export const getAllTeams = async (req: Request, res: Response) => {
    try {
        const teams = await Team.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            data: teams,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching teams',
        });
    }
};

export const getTeamById = async (req: Request, res: Response) => {
    try {
        const team = await Team.findById(req.params.id);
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
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching team',
        });
    }
};

export const createTeam = async (req: Request, res: Response) => {
    try {
        const team = new Team(req.body);
        await team.save();
        res.status(201).json({
            success: true,
            data: team,
            message: 'Team created successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating team',
        });
    }
};

export const updateTeam = async (req: Request, res: Response) => {
    try {
        const team = await Team.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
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
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating team',
        });
    }
};

export const deleteTeam = async (req: Request, res: Response) => {
    try {
        const team = await Team.findByIdAndDelete(req.params.id);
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
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting team',
        });
    }
};

export const updateTeamStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { field, status } = req.body;

        const updateData: any = {};
        if (field === 'manager') {
            updateData.approvedByManager = status;
        } else if (field === 'director') {
            updateData.approvedByDirector = status;
        }

        const team = await Team.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });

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
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating team status',
        });
    }
};
