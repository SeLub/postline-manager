import { FastifyRequest } from 'fastify';
import { RouteGenericInterface } from 'fastify/types/route';
import { Server, IncomingMessage, ServerResponse } from 'http';

export interface IStorageConfig {
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  endpoint: string;
  region: string;
}

export interface IPresignedUrlResponse {
  presignedURL: string;
}

export interface IFileDeleteResponse {
  success: boolean;
  message?: string;
}

export interface IFileListItem {
  Key: string;
  LastModified: Date;
  Size: number;
  ETag: string;
}

export interface IUserFileRequest {
  userId: string;
  filename: string;
}

export interface IUserListFilesRequest {
  userId: string;
  prefix?: string;
  maxKeys?: number;
}

// Define the JWT payload interface to match Fastify's expected structure
export interface IJWTPayload {
  _id: string;
  email: string;
  first_name: string;
  last_name: string;
  role_ids: string[];
  is_active: boolean;
  userId: string;        // Required by Fastify's JWTPayload
  subscriptionId: string; // Required by Fastify's JWTPayload
}

// Define custom route interface
export interface ICustomRouteInterface extends RouteGenericInterface {
  Body?: unknown;
  Querystring?: unknown;
  Params?: unknown;
  Headers?: unknown;
}

// Define the authenticated request interface
export interface IAuthenticatedRequest<T extends ICustomRouteInterface = ICustomRouteInterface> extends FastifyRequest<T> {
  user?: IJWTPayload;
}
