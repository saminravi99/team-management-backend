import { Response } from 'express';

interface SuccessResponse {
    success: true;
    data?: any;
    message?: string;
}

export const sendResponse = (
    res: Response,
    statusCode: number,
    data?: any,
    message?: string
) => {
    const response: SuccessResponse = {
        success: true,
    };

    if (data !== undefined) {
        response.data = data;
    }

    if (message) {
        response.message = message;
    }

    res.status(statusCode).json(response);
};
