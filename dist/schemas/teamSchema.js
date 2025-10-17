"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.teamSchema = exports.teamMemberSchema = void 0;
const zod_1 = require("zod");
exports.teamMemberSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    gender: zod_1.z.string().min(1, 'Gender is required'),
    dateOfBirth: zod_1.z.string().min(1, 'Date of birth is required'),
    contactNo: zod_1.z.string().min(1, 'Contact number is required'),
});
exports.teamSchema = zod_1.z.object({
    teamName: zod_1.z.string().min(1, 'Team name is required'),
    teamDescription: zod_1.z.string().min(1, 'Team description is required'),
    teamMembers: zod_1.z.array(exports.teamMemberSchema).min(1, 'At least one team member is required'),
    approvedByManager: zod_1.z.enum(['approved', 'not-approved', 'no-action']).default('no-action'),
    approvedByDirector: zod_1.z.enum(['approved', 'not-approved', 'no-action']).default('no-action'),
});
