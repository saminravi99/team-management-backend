import { z } from 'zod';

export const teamMemberSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    gender: z.string().min(1, 'Gender is required'),
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    contactNo: z.string().min(1, 'Contact number is required'),
});

export const teamSchema = z.object({
    teamName: z.string().min(1, 'Team name is required'),
    teamDescription: z.string().min(1, 'Team description is required'),
    teamMembers: z.array(teamMemberSchema).min(1, 'At least one team member is required'),
    approvedByManager: z.enum(['approved', 'not-approved', 'no-action']).default('no-action'),
    approvedByDirector: z.enum(['approved', 'not-approved', 'no-action']).default('no-action'),
});

export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Team = z.infer<typeof teamSchema>;
