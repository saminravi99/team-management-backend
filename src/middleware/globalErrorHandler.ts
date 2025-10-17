import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { handleJavaScriptError } from '../utils/handleJavaScriptError';
import { handleMongooseCastError } from '../utils/handleMongooseCastError';
import { handleMongooseDuplicateError } from '../utils/handleMongooseDuplicateError';
import { handleMongooseValidationError } from '../utils/handleMongooseValidationError';
import { handleZodError } from '../utils/handleZodError';

export const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error:', err);

    let statusCode = 500;
    let message = 'Internal server error';
    let errors: any[] | undefined;

    // Handle Zod validation errors
    if (err instanceof ZodError) {
        const formattedError = handleZodError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
        errors = formattedError.errors;
    }
    // Handle Mongoose validation errors
    else if (err instanceof mongoose.Error.ValidationError) {
        const formattedError = handleMongooseValidationError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
        errors = formattedError.errors;
    }
    // Handle Mongoose cast errors (invalid ObjectId)
    else if (err instanceof mongoose.Error.CastError) {
        const formattedError = handleMongooseCastError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    }
    // Handle Mongoose duplicate key errors
    else if (err.code === 11000) {
        const formattedError = handleMongooseDuplicateError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    }
    // Handle JavaScript native errors
    else if (err instanceof Error) {
        const formattedError = handleJavaScriptError(err);
        statusCode = formattedError.statusCode;
        message = formattedError.message;
    }
    // Default error response
    else {
        statusCode = 500;
        message = 'Internal server error';
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
    });
};
