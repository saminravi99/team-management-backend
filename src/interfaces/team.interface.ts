import { Document } from 'mongoose';

export enum ApprovalStatus {
    APPROVED = 'approved',
    NOT_APPROVED = 'not-approved',
    NO_ACTION = 'no-action',
}

export interface ITeamMember {
    name: string;
    gender: string;
    dateOfBirth: string;
    contactNo: string;
}

export interface ITeam extends Document {
    teamName: string;
    teamDescription: string;
    teamMembers: ITeamMember[];
    approvedByManager: ApprovalStatus;
    approvedByDirector: ApprovalStatus;
    createdAt: Date;
    updatedAt: Date;
}
