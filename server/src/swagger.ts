import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { NODE_ENV, PORT } from './common/config';
import { OpenAPIV3 } from 'openapi-types';

interface SwaggerConfig {
  openapi: OpenAPIV3.Document;
}

const swaggerConfig: SwaggerConfig = {
  openapi: {
    openapi: '3.0.0',
    info: {
      title: 'PostUp API',
      description: 'PostUp Telegram auto-posting application API',
      version: '1.0.0',
    },
    tags: [
      { name: 'Subscriptions', description: 'Subscription management endpoints' },
      { name: 'Channels', description: 'Channel management endpoints' },
      { name: 'Bots', description: 'Bot management endpoints' },
      { name: 'Postlines', description: 'Postline management endpoints' },
      { name: 'Posts', description: 'Post management endpoints' },
      { name: 'Users', description: 'User management endpoints' },
      { name: 'Roles', description: 'Roles management endpoints' },
      { name: 'Permissions', description: 'Permissions management endpoints' },
      { name: 'Plans', description: 'Plans management endpoints' },
      { name: 'Auth', description: 'Authentication endpoints' },
      { name: 'Health', description: 'Healthcheck endpoints' },
      { name: 'Storage', description: 'Storage endpoints' },
    ],
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: `${NODE_ENV} server`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http' as const,
          scheme: 'bearer' as const,
          bearerFormat: 'JWT',
          description: 'Enter your JWT token'
        }
      }
    },
    security: [{
      bearerAuth: []
    }],
    paths: {}
  }
};

export const registerSwagger = async (server: FastifyInstance): Promise<void> => {
  await server.register(fastifySwagger, swaggerConfig);

  await server.register(fastifySwaggerUi, {
    routePrefix: '/swagger',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
      persistAuthorization: true
    },
    staticCSP: false,
    transformSpecification: (
      swaggerObject: Record<string, any>,
      request: FastifyRequest,
      reply: FastifyReply
    ): Record<string, any> => {
      if (swaggerObject.paths) {
        // Remove security for auth endpoints
        if (swaggerObject.paths['/auth/login']?.post) {
          swaggerObject.paths['/auth/login'].post.security = [];
        }
        if (swaggerObject.paths['/auth/register']?.post) {
          swaggerObject.paths['/auth/register'].post.security = [];
        }
      }
      return swaggerObject;
    }
  });
};
