import mongoose from 'mongoose';
import { config } from './config.js';


const connectDB = async () => {

    try {
        mongoose.connection.on('connected', () => {
            console.log('Connected to MongoDB Atlas successfully!');
        })

        mongoose.connection.on('error', (err) => {
            console.error('Error connecting to MongoDB Atlas:', err);
        });

        await mongoose.connect(config.mongoURI as string);
    } catch (error) {
        console.error('Connection failed:', error);
        process.exit(1);
    }

}

export default connectDB;