interface FormattedError {
    statusCode: number;
    message: string;
    errors?: any[];
}

export const handleMongooseCastError = (error: any): FormattedError => {
    return {
        statusCode: 400,
        message: `Invalid ${error.path}: ${error.value}`,
    };
};
