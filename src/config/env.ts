import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

interface EnvConfig {
    PORT: number;
    MONGODB_URI: string;
    NODE_ENV: string;
}

const getEnvVariable = (key: string, defaultValue?: string): string => {
    const value = process.env[key] || defaultValue;
    if (!value) {
        throw new Error(`Environment variable ${key} is not defined`);
    }
    return value;
};

export const env: EnvConfig = {
    PORT: parseInt(getEnvVariable('PORT', '5000'), 10),
    MONGODB_URI: getEnvVariable('MONGODB_URI'),
    NODE_ENV: getEnvVariable('NODE_ENV', 'development'),
};
