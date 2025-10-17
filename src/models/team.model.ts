import mongoose, { Schema } from 'mongoose';
import { ApprovalStatus, ITeam, ITeamMember } from '../interfaces/team.interface';

const TeamMemberSchema = new Schema<ITeamMember>({
    name: { type: String, required: true },
    gender: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    contactNo: { type: String, required: true },
});

const TeamSchema = new Schema<ITeam>(
    {
        teamName: { type: String, required: true },
        teamDescription: { type: String, required: true },
        teamMembers: [TeamMemberSchema],
        approvedByManager: {
            type: String,
            enum: Object.values(ApprovalStatus),
            default: ApprovalStatus.NO_ACTION,
        },
        approvedByDirector: {
            type: String,
            enum: Object.values(ApprovalStatus),
            default: ApprovalStatus.NO_ACTION,
        },
    },
    { timestamps: true }
);

export default mongoose.model<ITeam>('Team', TeamSchema);
