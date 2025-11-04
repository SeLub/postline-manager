import { FastifyInstance } from 'fastify';
import { logError, logInfo } from './common/logger';
import { closeDB } from './db/connection';


export const handleExit = () => {
  process.on('exit', (code) => {
    console.log(`Process exit with code: ${code}`); // Temporary console.log for debugging
    logError(`Process exit with code: ${code}`);
  });

  process.on('SIGTERM', () => {
    console.log('Received SIGTERM'); // Temporary console.log for debugging
    logError('Received SIGTERM signal');
    process.exit(0);
  });

  process.on('SIGINT', () => {
    console.log('Received SIGINT'); // Temporary console.log for debugging
    logError('Received SIGINT signal');
    process.exit(0);
  });
};

const gracefulShutdown = async () => {
  try {
    logInfo('🔵 Received shutdown signal, closing connections...');
    await closeDB();
    process.exit(0);
  } catch (error) {
    logError('🔴 Error during graceful shutdown', { error });
    process.exit(1);
  }
};

export const handleUncaughtErrors = () => {
  // Handle uncaught Promise rejections
  process.on('unhandledRejection', (reason: unknown) => {
    console.error('Unhandled Rejection:', reason); // Temporary console.error for debugging
    logError('Unhandled Promise Rejection', {
      error: reason instanceof Error ? reason : new Error(String(reason))
    });
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (error: Error) => {
    console.error('Uncaught Exception:', error); // Temporary console.error for debugging
    logError('Uncaught Exception', { error });
  });
};
