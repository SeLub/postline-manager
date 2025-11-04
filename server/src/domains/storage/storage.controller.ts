import { FastifyInstance, FastifyRequest, FastifyReply, preHandlerHookHandler } from 'fastify';
import { StorageService } from './storage.service';
import { storageSchema } from './storage.schema';
import { logRequest, logResponse, logError } from '../../common/logger';
import { IAuthenticatedRequest, IJWTPayload, IUserFileRequest, IUserListFilesRequest } from './storage.types';

// Import environment variables
import { 
  STORAGE_ACCESS_KEY_ID, 
  STORAGE_SECRET_ACCESS_KEY, 
  STORAGE_BUCKET_NAME, 
  STORAGE_ENDPOINT 
} from '../../common/config';

// Create storage service instance
const storageService = new StorageService({
  accessKeyId: STORAGE_ACCESS_KEY_ID,
  secretAccessKey: STORAGE_SECRET_ACCESS_KEY,
  bucketName: STORAGE_BUCKET_NAME,
  endpoint: STORAGE_ENDPOINT,
  region: 'global'
});
console.log('==================> ', storageService);

const validateUserAccess: preHandlerHookHandler = async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    try {
      const user = request.user as IJWTPayload | undefined;
      
      if (!user) {
        logError('User not authenticated');
        return reply.code(401).send({ 
          error: 'Authentication required' 
        });
      }
  
      // Get the requested userId from params
      const requestedUserId = (request.params as { userId: string }).userId;
  
      if (!requestedUserId) {
        logError('No userId provided in request params');
        return reply.code(400).send({ 
          error: 'User ID is required' 
        });
      }
  
      // Check if user is accessing their own resources
      if (user._id !== requestedUserId) {
        logError('Unauthorized access attempt', {
          authenticatedUserId: user._id,
          requestedUserId
        });
        return reply.code(403).send({ 
          error: 'Access denied. You can only access your own resources' 
        });
      }
  
      // Check if user is active
      if (!user.is_active) {
        logError('Inactive user attempt', { userId: user._id });
        return reply.code(403).send({ 
          error: 'Account is inactive' 
        });
      }
  
      return;
    } catch (error) {
      logError('Error in validateUserAccess', { error });
      return reply.code(500).send({ 
        error: 'Internal server error during access validation' 
      });
    }
  };
  

export default async function storageController(fastify: FastifyInstance) {
  // List files
  fastify.get<{ Params: { userId: string }, Querystring: { prefix?: string, maxKeys?: number } }>(
    '/files/:userId',
    { 
      schema: storageSchema.listFiles,
      preHandler: validateUserAccess
    },
    async (request, reply) => {
      try {
        const { userId } = request.params;
        const { prefix, maxKeys } = request.query;
        
        logRequest('GET /files/:userId', { userId, prefix, maxKeys });
        
        // Pass options as an object
        const files = await storageService.listUserFiles(userId, {
          maxKeys,
          prefix
        });
        
        logResponse('Files listed successfully', { userId, count: files.length });
        
        return reply.code(200).send(files);
      } catch (error) {
        logError('Error listing files', { error });
        return reply.code(500).send({ error: 'Failed to list files' });
      }
    }
  );

  // Get presigned URL for file upload
  fastify.get<{ Params: IUserFileRequest }>(
    '/url/:userId/:filename',
    { 
      schema: storageSchema.getPresignedUrl,
      preHandler: validateUserAccess
    },
    async (request, reply) => {
      try {
        const { userId, filename } = request.params;
        logRequest('GET /url/:userId/:filename', { userId, filename });
        
        const presignedUrl = await storageService.getPresignedUrl(filename, userId);
        logResponse('Presigned URL generated successfully', { userId, filename });
        
        return reply.code(200).send(presignedUrl);
      } catch (error) {
        logError('Error generating presigned URL', { error });
        return reply.code(500).send({ error: 'Failed to generate presigned URL' });
      }
    }
  );

  // Delete file
  fastify.delete<{ Params: IUserFileRequest }>(
    '/file/:userId/:filename',
    { 
      schema: storageSchema.deleteFile,
      preHandler: validateUserAccess
    },
    async (request, reply) => {
      try {
        const { userId, filename } = request.params;
        logRequest('DELETE /file/:userId/:filename', { userId, filename });
        
        const result = await storageService.deleteFile(filename, userId);
        
        if (result.success) {
          logResponse('File deleted successfully', { userId, filename });
          return reply.code(200).send(result);
        } else {
          logError('Error deleting file', { userId, filename, message: result.message });
          return reply.code(500).send(result);
        }
      } catch (error) {
        logError('Error deleting file', { error });
        return reply.code(500).send({ success: false, message: 'Failed to delete file' });
      }
    }
  );
}
