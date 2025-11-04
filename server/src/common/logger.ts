// src/common/logger.ts
import pino from 'pino';
import { LOG_LEVEL } from './config';

const logLevel = LOG_LEVEL || 'info';

// Define types for our logger
type LogObject = Record<string, unknown>;

// Create base logger instance
export const logger = pino({
  level: logLevel,
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: "SYS:standard",
      ignore: 'pid,hostname',
    }
  }
});

// Helper functions
export const logRequest = (msg: string, obj?: LogObject) => {
  const safeObj = obj ? removeUnserializableProperties(obj) as LogObject : {};
  logger.info({ type: 'request', ...safeObj }, msg);
};

export const logResponse = (msg: string, obj?: LogObject) => {
  const safeObj = obj ? removeUnserializableProperties(obj) as LogObject : {};
  logger.info({ type: 'response', ...safeObj }, msg);
};

export const logError = (message: string, context?: unknown) => {
  if (context instanceof Error) {
    logger.error({ 
      err: serializeError(context)
    }, message);
  } else if (context && typeof context === 'object' && 'error' in context) {
    const { error, ...rest } = context as { error: unknown; [key: string]: unknown };
    const safeRest = removeUnserializableProperties(rest) as LogObject;
    
    if (error instanceof Error) {
      logger.error({ 
        err: serializeError(error),
        ...safeRest 
      }, message);
    } else {
      logger.error({ 
        error: removeUnserializableProperties(error),
        ...safeRest 
      }, message);
    }
  } else {
    const safeContext = context ? 
      removeUnserializableProperties(context) as LogObject : 
      {};
    logger.error(safeContext, message);
  }
};

export const logInfo = (message: string, context?: unknown) => {
  const safeContext = context ? 
    removeUnserializableProperties(context) as LogObject : 
    {};
  logger.info(safeContext, message);
};

export const logWarn = (message: string, context?: unknown) => {
  const safeContext = context ? 
    removeUnserializableProperties(context) as LogObject : 
    {};
  logger.warn(safeContext, message);
};

export const logDebug = (message: string, context?: unknown) => {
  const safeContext = context ? 
    removeUnserializableProperties(context) as LogObject : 
    {};
  logger.debug(safeContext, message);
};

// Utility function to serialize Error objects
function serializeError(error: Error): LogObject {
  return {
    type: error.constructor.name,
    message: error.message,
    stack: error.stack,
    ...Object.getOwnPropertyNames(error)
      .filter(prop => !['name', 'message', 'stack'].includes(prop))
      .reduce((acc, prop) => {
        const value = (error as any)[prop];
        if (typeof value !== 'function' && typeof value !== 'symbol') {
          acc[prop] = value;
        }
        return acc;
      }, {} as LogObject)
  };
}

// Utility function to remove unserializable properties
function removeUnserializableProperties(obj: unknown): unknown {
  if (obj === null || obj === undefined) {
    return {};
  }

  if (obj instanceof Error) {
    return serializeError(obj);
  }

  if (Array.isArray(obj)) {
    return obj.map(removeUnserializableProperties);
  }

  if (typeof obj === 'object') {
    return Object.entries(obj as LogObject).reduce((acc, [key, value]) => {
      if (typeof value !== 'function' && typeof value !== 'symbol') {
        acc[key] = removeUnserializableProperties(value);
      }
      return acc;
    }, {} as LogObject);
  }

  // Return primitive values as-is
  return obj;
}
