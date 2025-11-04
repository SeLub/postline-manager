# Database

MongoDB database setup for the Postline Manager system.

## Structure

- `docker-compose.yml` - MongoDB and Mongo Express setup

## Development

### Start MongoDB with Mongo Express
```bash
cd db
docker-compose up -d
```

### Access
- MongoDB: `mongodb://admin:pass@localhost:27017`
- Mongo Express: http://localhost:8081

### Stop
```bash
docker-compose down
```