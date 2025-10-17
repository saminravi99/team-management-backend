import { z } from 'zod';
import { ApprovalStatus } from '../interfaces/team.interface';

export const teamMemberZodSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    gender: z.string().min(1, 'Gender is required'),
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    contactNo: z.string().min(1, 'Contact number is required'),
});

export const teamZodSchema = z.object({
    teamName: z.string().min(1, 'Team name is required'),
    teamDescription: z.string().min(1, 'Team description is required'),
    teamMembers: z
        .array(teamMemberZodSchema)
        .min(1, 'At least one team member is required'),
    approvedByManager: z
        .nativeEnum(ApprovalStatus)
        .default(ApprovalStatus.NO_ACTION),
    approvedByDirector: z
        .nativeEnum(ApprovalStatus)
        .default(ApprovalStatus.NO_ACTION),
});

export type TeamMemberValidation = z.infer<typeof teamMemberZodSchema>;
export type TeamValidation = z.infer<typeof teamZodSchema>;
