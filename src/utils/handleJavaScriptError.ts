import { StatusCodes } from 'http-status-codes';

interface FormattedError {
    statusCode: number;
    message: string;
}

export const handleJavaScriptError = (error: Error): FormattedError => {
    return {
        statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
        message: error.message || 'Internal server error',
    };
};
