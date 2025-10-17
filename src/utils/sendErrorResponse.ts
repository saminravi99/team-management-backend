import { Response } from 'express';

interface ErrorResponse {
    success: false;
    message: string;
    errors?: any[];
}

export const sendErrorResponse = (
    res: Response,
    statusCode: number,
    message: string,
    errors?: any[]
) => {
    const response: ErrorResponse = {
        success: false,
        message,
    };

    if (errors) {
        response.errors = errors;
    }

    res.status(statusCode).json(response);
};
