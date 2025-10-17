import { ZodError } from 'zod';

interface FormattedError {
    statusCode: number;
    message: string;
    errors?: any[];
}

export const handleZodError = (error: ZodError): FormattedError => {
    const errors = error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
    }));

    return {
        statusCode: 400,
        message: 'Validation error',
        errors,
    };
};
