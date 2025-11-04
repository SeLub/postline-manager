import {
    S3Client,
    ListBucketsCommand,
    PutObjectCommand,
    DeleteObjectCommand,
    ListObjectsV2Command,
    GetObjectCommand,
    ObjectCannedACL // Import this type
  } from '@aws-sdk/client-s3';
  import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
  import { IStorageConfig, IPresignedUrlResponse, IFileDeleteResponse, IFileListItem } from './storage.types';
  import { logError, logInfo } from '../../common/logger';
  
  export class StorageService {
    private s3Client: S3Client;
    private bucketName: string;
    private endpoint: string;
  
    constructor(config: IStorageConfig) {
      this.bucketName = config.bucketName;
      this.endpoint = config.endpoint;
      this.s3Client = new S3Client({
        endpoint: config.endpoint,
        credentials: {
          accessKeyId: config.accessKeyId,
          secretAccessKey: config.secretAccessKey
        },
        region: config.region || 'global'
      });
      
      logInfo('Storage service initialized');
    }
  
    /**
     * Get content type based on file extension
     */
    getContentType(filePath: string): string {
      const ext = '.' + filePath.toLowerCase().split('.').pop();
      switch (ext) {
        case '.jpg':
        case '.jpeg':
          return 'image/jpeg';
        case '.gif':
          return 'image/gif';
        case '.png':
          return 'image/png';
        case '.csv':
          return 'text/csv';
        case '.txt':
          return 'text/plain';
        case '.doc':
          return 'application/msword';
        case '.pdf':
          return 'application/pdf';
        case '.avi':
          return 'video/x-msvideo';
        case '.mp3':
          return 'audio/mp3';
        case '.mp4':
          return 'video/mp4';
        case '.mpeg':
          return 'video/mpeg';
        case '.webp':
          return 'image/webp';
        case '.webm':
          return 'video/webm';
        case '.xls':
        case '.xlsx':
          return 'application/vnd.ms-excel';
        default:
          throw new Error('Unsupported file type');
      }
    }
  
    /**
     * List all buckets
     */
    async listBuckets(): Promise<any> {
      try {
        const bucketsData = await this.s3Client.send(new ListBucketsCommand({}));
        return bucketsData.Buckets;
      } catch (error) {
        logError('Error listing buckets', { error });
        throw error;
      }
    }
  
    /**
     * List files in the bucket
     */
    async listFiles(maxKeys: number = 100): Promise<IFileListItem[]> {
      try {
        const command = new ListObjectsV2Command({
          Bucket: this.bucketName,
          MaxKeys: maxKeys
        });
  
        const { Contents } = await this.s3Client.send(command);
        return Contents as IFileListItem[] || [];
      } catch (error) {
        logError('Error listing files', { error });
        throw error;
      }
    }
  
    /**
     * Generate a presigned URL for file upload
     */
    async getPresignedUrl(filename: string, userId: string, expiresIn: number = 3600): Promise<IPresignedUrlResponse> {
        try {
          // Use userId in the path to segregate user files
          const fileNameWithPath = `users/${userId}/images/${decodeURIComponent(filename)}`;
          const contentType = this.getContentType(fileNameWithPath);
      
          const commandParams = {
            Bucket: this.bucketName,
            Key: fileNameWithPath,
            ACL: 'private' as ObjectCannedACL // Change to private instead of public-read
          };
      
          const putCommand = new PutObjectCommand(commandParams);
          const presignedURL = await getSignedUrl(this.s3Client, putCommand, { expiresIn });
          
          return { presignedURL };
        } catch (error) {
          logError('Error generating presigned URL', { error, filename });
          throw error;
        }
      }
  
    /**
     * Delete a file from the bucket
     */
    async deleteFile(filename: string, userId: string): Promise<IFileDeleteResponse> {
        try {
          const fileNameWithPath = `users/${userId}/images/${decodeURIComponent(filename)}`;
      
          const commandParams = {
            Bucket: this.bucketName,
            Key: fileNameWithPath
          };
      
          const deleteCommand = new DeleteObjectCommand(commandParams);
          await this.s3Client.send(deleteCommand);
          
          return { success: true, message: 'File deleted successfully' };
        } catch (error) {
          logError('Error deleting file', { error, filename });
          return { success: false, message: error instanceof Error ? error.message : 'Unknown error' };
        }
      }

      // Add method to list user's files
      async listUserFiles(
        userId: string,
        options?: {
          maxKeys?: number;
          prefix?: string;
        }
      ): Promise<IFileListItem[]> {
        try {
          const command = new ListObjectsV2Command({
            Bucket: this.bucketName,
            Prefix: options?.prefix ? `users/${userId}/${options.prefix}` : `users/${userId}/`,
            MaxKeys: options?.maxKeys || 100
          });
    
          const { Contents } = await this.s3Client.send(command);
          return Contents as IFileListItem[] || [];
        } catch (error) {
          logError('Error listing user files', { error });
          throw error;
        }
      }

    // Modified getPublicUrl method to use presigned URLs for temporary access
    async getFileUrl(filename: string, userId: string, expiresIn: number = 3600): Promise<string> {
        const fileNameWithPath = `users/${userId}/images/${encodeURIComponent(filename)}`;
        
        const command = new GetObjectCommand({
        Bucket: this.bucketName,
        Key: fileNameWithPath,
        });
    
        return await getSignedUrl(this.s3Client, command, { expiresIn });
    }
  
    /**
     * Get a file's public URL
     */
    getPublicUrl(filename: string): string {
      const fileNameWithPath = `images/${encodeURIComponent(filename)}`;
      // Fix the endpoint.replace issue by using string concatenation instead
      return `https://${this.bucketName}.${this.endpoint.toString().replace(/^https?:\/\//, '')}/images/${filename}`;
    }
  }
  