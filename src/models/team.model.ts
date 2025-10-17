import mongoose, { Schema } from 'mongoose';
import { ApprovalStatus, ITeam } from '../interfaces/team.interface';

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
