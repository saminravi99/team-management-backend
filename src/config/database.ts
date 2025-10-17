import mongoose from 'mongoose';
import { env } from './env';

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(env.MONGODB_URI);
        console.log(`MongoDB Connected: ${connection.connection.host}`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};

export default connectDB;
