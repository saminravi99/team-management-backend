"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTeamStatus = exports.deleteTeam = exports.updateTeam = exports.createTeam = exports.getTeamById = exports.getAllTeams = void 0;
const Team_1 = __importDefault(require("../models/Team"));
const getAllTeams = async (req, res) => {
    try {
        const teams = await Team_1.default.find().sort({ createdAt: -1 });
        res.json({
            success: true,
            data: teams,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching teams',
        });
    }
};
exports.getAllTeams = getAllTeams;
const getTeamById = async (req, res) => {
    try {
        const team = await Team_1.default.findById(req.params.id);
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
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching team',
        });
    }
};
exports.getTeamById = getTeamById;
const createTeam = async (req, res) => {
    try {
        const team = new Team_1.default(req.body);
        await team.save();
        res.status(201).json({
            success: true,
            data: team,
            message: 'Team created successfully',
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating team',
        });
    }
};
exports.createTeam = createTeam;
const updateTeam = async (req, res) => {
    try {
        const team = await Team_1.default.findByIdAndUpdate(req.params.id, req.body, {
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
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating team',
        });
    }
};
exports.updateTeam = updateTeam;
const deleteTeam = async (req, res) => {
    try {
        const team = await Team_1.default.findByIdAndDelete(req.params.id);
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
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting team',
        });
    }
};
exports.deleteTeam = deleteTeam;
const updateTeamStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { field, status } = req.body;
        const updateData = {};
        if (field === 'manager') {
            updateData.approvedByManager = status;
        }
        else if (field === 'director') {
            updateData.approvedByDirector = status;
        }
        const team = await Team_1.default.findByIdAndUpdate(id, updateData, {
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
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating team status',
        });
    }
};
exports.updateTeamStatus = updateTeamStatus;
