import mongoose, { Document, Schema } from 'mongoose';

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
    approvedByManager: 'approved' | 'not-approved' | 'no-action';
    approvedByDirector: 'approved' | 'not-approved' | 'no-action';
    createdAt: Date;
    updatedAt: Date;
}

const TeamMemberSchema = new Schema({
    name: { type: String, required: true },
    gender: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    contactNo: { type: String, required: true },
});

const TeamSchema = new Schema(
    {
        teamName: { type: String, required: true },
        teamDescription: { type: String, required: true },
        teamMembers: [TeamMemberSchema],
        approvedByManager: {
            type: String,
            enum: ['approved', 'not-approved', 'no-action'],
            default: 'no-action',
        },
        approvedByDirector: {
            type: String,
            enum: ['approved', 'not-approved', 'no-action'],
            default: 'no-action',
        },
    },
    { timestamps: true }
);

export default mongoose.model<ITeam>('Team', TeamSchema);
