# Postline Manager - Monorepo

A comprehensive Telegram bot publishing management system with drag-and-drop UI for composing Postlines from shared content databases.

## 📁 Project Structure

```
/postline-manager
├── /db          → MongoDB Docker Compose
├── /server      → Fastify backend (API routes, auth, business logic)
├── /spa         → React SPA (dashboard, protected routes, drag-and-drop UI)
└── /website     → Astro marketing site (blog, docs, pricing, landing pages)
```

## 🚀 Quick Start

### Full Stack Development (Docker)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

**Services:**
- SPA: http://localhost:3001
- Server API: http://localhost:3000
- Website: http://localhost:3002
- MongoDB: mongodb://admin:pass@localhost:27017
- Mongo Express: http://localhost:8081

### Individual Development

#### SPA Development
```bash
cd spa
npm install
npm run dev
```

#### Server Development
```bash
cd server
npm install
npm run dev
```

#### Website Development
```bash
cd website
npm install
npm run dev
```

#### Database Only
```bash
cd db
docker-compose up -d
```

## ✨ Features

- **Shared Databases**: Global content resources reusable across multiple Postlines
- **Drag-to-Attach**: Intuitive drag-and-drop interface
- **Authentication**: Login/Register system with dark/light mode
- **Responsive Design**: Works on desktop and mobile
- **Monorepo Architecture**: Organized codebase for scalability
- **Docker Support**: Full containerization for easy development

## 🛠️ Tech Stack

- **Frontend**: React 18+ with Vite
- **Backend**: Fastify with TypeScript
- **Marketing**: Astro with Titan Core template
- **Database**: MongoDB 7 with Mongoose
- **Drag & Drop**: dnd-kit
- **Containerization**: Docker & Docker Compose

## 🔧 Environment Variables

### Server
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

### Database
- `MONGO_INITDB_ROOT_USERNAME=admin`
- `MONGO_INITDB_ROOT_PASSWORD=pass`