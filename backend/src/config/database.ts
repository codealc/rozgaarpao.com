import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rozgaarpao';

        await mongoose.connect(mongoURI);

        console.log('✓ MongoDB Connected Successfully');
        if (mongoose.connection.db) {
            console.log(`  Database: ${mongoose.connection.db.databaseName}`);
        }

    } catch (error: any) {
        console.error('✗ MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

// Handle MongoDB connection events
mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
    console.error('MongoDB error:', err);
});

export default connectDB;
