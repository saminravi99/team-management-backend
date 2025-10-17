import type { ITeam } from '../interfaces/team.interface';
import Team from '../models/team.model';

export const getAllTeamsFromDB = async () => {
    return await Team.find().sort({ createdAt: -1 });
};

export const getTeamByIdFromDB = async (id: string) => {
    return await Team.findById(id);
};

export const createTeamInDB = async (teamData: Partial<ITeam>) => {
    const team = new Team(teamData);
    return await team.save();
};

export const updateTeamInDB = async (id: string, teamData: Partial<ITeam>) => {
    return await Team.findByIdAndUpdate(id, teamData, {
        new: true,
        runValidators: true,
    });
};

export const deleteTeamFromDB = async (id: string) => {
    return await Team.findByIdAndDelete(id);
};

export const updateTeamStatusInDB = async (
    id: string,
    field: string,
    status: string
) => {
    const updateData: any = {};
    if (field === 'manager') {
        updateData.approvedByManager = status;
    } else if (field === 'director') {
        updateData.approvedByDirector = status;
    }

    return await Team.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
    });
};
