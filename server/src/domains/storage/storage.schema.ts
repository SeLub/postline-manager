const errorSchema = {
    type: 'object',
    properties: {
      error: { type: 'string' }
    }
  };

export const storageSchema = {
    // GET /storage/files
    listFiles: {
        tags: ['Storage'],
        summary: 'List files in storage for specific user',
        params: {
          type: 'object',
          required: ['userId'],
          properties: {
            userId: { type: 'string', description: 'User ID' }
          }
        },
        querystring: {
          type: 'object',
          properties: {
            prefix: { type: 'string', description: 'Filter files by prefix' },
            maxKeys: { type: 'number', description: 'Maximum number of files to return' }
          }
        },
        response: {
          200: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                Key: { type: 'string' },
                LastModified: { type: 'string', format: 'date-time' },
                Size: { type: 'number' },
                ETag: { type: 'string' }
              }
            }
          },
          400: errorSchema,
          401: errorSchema,
          403: errorSchema,
          500: errorSchema,
        }
      },
  
    // GET /storage/url/:filename
    getPresignedUrl: {
        tags: ['Storage'],
        summary: 'Get presigned URL for file upload',
        params: {
          type: 'object',
          required: ['userId', 'filename'],
          properties: {
            userId: { type: 'string', description: 'User ID' },
            filename: { type: 'string', description: 'File name' }
          }
        },
        security: [
          { bearerAuth: [] }
        ],
        response: {
          200: {
            type: 'object',
            properties: {
              presignedURL: { type: 'string' }
            }
          },
          400: errorSchema,
          401: errorSchema,
          403: errorSchema,
          500: errorSchema,
        }
      },
  
    // DELETE /storage/file/:filename
    deleteFile: {
        tags: ['Storage'],
        summary: 'Delete file from storage',
        params: {
          type: 'object',
          required: ['userId', 'filename'],
          properties: {
            userId: { type: 'string', description: 'User ID' },
            filename: { type: 'string', description: 'File name to delete' }
          }
        },
        response: {
          200: {
            type: 'object',
            properties: {
              success: { type: 'boolean' },
              message: { type: 'string', nullable: true }
            }
          },
          400: errorSchema,
          401: errorSchema,
          403: errorSchema,
          500: errorSchema,
        }
      }
  };
  