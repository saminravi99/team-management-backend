interface FormattedError {
    statusCode: number;
    message: string;
}

export const handleJavaScriptError = (error: Error): FormattedError => {
    return {
        statusCode: 500,
        message: error.message || 'Internal server error',
    };
};
