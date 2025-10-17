import { StatusCodes } from 'http-status-codes';

interface FormattedError {
    statusCode: number;
    message: string;
    errors?: any[];
}

export const handleMongooseDuplicateError = (error: any): FormattedError => {
    const field = Object.keys(error.keyValue)[0];
    const value = error.keyValue[field];

    return {
        statusCode: StatusCodes.BAD_REQUEST,
        message: `Duplicate value for ${field}: ${value}. Please use another value.`,
    };
};
