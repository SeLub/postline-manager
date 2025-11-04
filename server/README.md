# Postline Manager Server

Fastify-based backend API for the Postline Manager system.

## Features

- RESTful API endpoints
- Authentication & authorization
- MongoDB integration
- Telegram bot management
- TypeScript with ts-node

## Development

### Local Development
```bash
npm install
npm run dev
```

### Docker Development
```bash
docker build -t postline-server .
docker run -p 3000:3000 postline-server
```

### Scripts
- `npm run dev` - Start development server with nodemon
- `npm run dev:docker` - Start development server for Docker
- `npm run build` - Build TypeScript to dist/
- `npm start` - Build and start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)