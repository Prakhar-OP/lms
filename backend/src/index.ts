import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';

// Load environment variables
dotenv.config();

const app = express();
const port = Number(process.env.PORT || 5000);
const host = process.env.HOST || '127.0.0.1';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let memoryServer: MongoMemoryServer | null = null;

const connectToDatabase = async () => {
  const preferredUri = process.env.MONGODB_URI;
  const allowMemoryDb = process.env.USE_IN_MEMORY_DB !== 'false';

  if (preferredUri) {
    try {
      await mongoose.connect(preferredUri);
      logger.info('Connected to MongoDB using configured URI');
      return;
    } catch (error) {
      logger.error('Failed to connect using provided MONGODB_URI:', error);
      if (!allowMemoryDb) {
        throw error;
      }
    }
  }

  if (!allowMemoryDb) {
    throw new Error('MONGODB_URI is not defined and in-memory DB is disabled.');
  }

  try {
    memoryServer = await MongoMemoryServer.create();
    const fallbackUri = memoryServer.getUri('campusconnect');
    await mongoose.connect(fallbackUri);
    logger.warn('Using in-memory MongoDB instance for development.');
  } catch (error) {
    logger.error('MongoDB connection error (in-memory fallback failed):', error);
    throw error;
  }
};

// Basic route for testing
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Error handling middleware
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectToDatabase();

    app.listen(port, host, () => {
      logger.info(`Server is running on http://${host}:${port}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

const gracefulShutdown = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
  process.exit(0);
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);