import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { handleJavaScriptError } from '../utils/handleJavaScriptError';
import { handleMongooseCastError } from '../utils/handleMongooseCastError';
import { handleMongooseDuplicateError } from '../utils/handleMongooseDuplicateError';
import { handleMongooseValidationError } from '../utils/handleMongooseValidationError';
import { handleZodError } from '../utils/handleZodError';
import { sendErrorResponse } from '../utils/sendErrorResponse';

export const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error:', err);

    let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: any[] | undefined;

    if (err instanceof ZodError) {
        const formattedError = handleZodError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
        errors = formattedError.errors;
    } else if (err instanceof mongoose.Error.ValidationError) {
        const formattedError = handleMongooseValidationError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
        errors = formattedError.errors;
    } else if (err instanceof mongoose.Error.CastError) {
        const formattedError = handleMongooseCastError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    } else if (err.code === 11000) {
        const formattedError = handleMongooseDuplicateError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    } else if (err instanceof Error) {
        const formattedError = handleJavaScriptError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    }

    sendErrorResponse(res, statusCode, message, errors);
};
