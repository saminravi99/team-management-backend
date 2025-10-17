import { StatusCodes } from 'http-status-codes';

interface FormattedError {
    statusCode: number;
    message: string;
    errors?: any[];
}

export const handleMongooseCastError = (error: any): FormattedError => {
    return {
        statusCode: StatusCodes.BAD_REQUEST,
        message: `Invalid ${error.path}: ${error.value}`,
    };
};
