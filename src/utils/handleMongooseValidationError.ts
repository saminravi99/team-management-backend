import mongoose from 'mongoose';

interface FormattedError {
    statusCode: number;
    message: string;
    errors?: any[];
}

export const handleMongooseValidationError = (
    error: mongoose.Error.ValidationError
): FormattedError => {
    const errors = Object.values(error.errors).map((err) => ({
        field: err.path,
        message: err.message,
    }));

    return {
        statusCode: 400,
        message: 'Validation error',
        errors,
    };
};
