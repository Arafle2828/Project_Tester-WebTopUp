# GameTop Development Commands

## Quick Setup
```bash
# Full setup from scratch
npm run setup

# Setup database only
npm run db:setup

# Reset database
npm run db:reset
```

## Development
```bash
# Start both frontend and backend
npm run dev

# Start frontend only
npm run dev:frontend

# Start backend only  
npm run dev:backend

# Watch mode with hot reload
npm run dev:watch
```

## Testing
```bash
# Run all tests
npm run test

# Run backend tests only
npm run test:backend

# Run frontend tests only
npm run test:frontend

# Run tests with coverage
npm run test:coverage
```

## Building
```bash
# Build everything for production
npm run build

# Build frontend only
npm run build:frontend

# Build backend only
npm run build:backend
```

## Database Operations
```bash
# Run migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed

# Backup database
npm run db:backup

# Restore database
npm run db:restore
```

## Code Quality
```bash
# Run linter on all code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run type-check
```

## Docker (if using Docker)
```bash
# Build and start with Docker
npm run docker:up

# Stop Docker containers
npm run docker:down

# View Docker logs
npm run docker:logs
```