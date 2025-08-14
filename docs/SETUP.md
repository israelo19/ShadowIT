# Setup Guide

This guide will help you set up Shadow IT Radar for local development.

## Prerequisites

- Node.js 18+ and npm 8+
- Python 3.12+ (Python 3.13 supported)
- Docker and Docker Compose (optional for production)

## Local Development (Recommended)

For local development with SQLite (no Docker required):

```bash
# Clone and setup
git clone <repository-url>
cd ShadowIT

# Run the complete setup
make setup

# Initialize database and demo data
make migrate
make seed

# Start development servers
make run-local
```

This will start:
- Backend API on http://localhost:8000
- Frontend on http://localhost:3000 (or 3001 if 3000 is busy)
- API Documentation on http://localhost:8000/docs

### Demo Credentials
- **Admin**: admin@demo.com / password
- **Analyst**: analyst@demo.com / password
- **Viewer**: viewer@demo.com / password

## Docker Setup (Production)

For production-like environment with PostgreSQL and Redis:

```bash
# Clone and setup
git clone <repository-url>
cd ShadowIT

# Setup environment
make setup

# Start all services
make run
```

Visit http://localhost:3000 to access the application.

## Manual Setup

### 1. Database Setup

```bash
# Install PostgreSQL 16
brew install postgresql@16  # macOS
sudo apt-get install postgresql-16  # Ubuntu

# Create database
createdb shadowit_radar

# Install Redis
brew install redis  # macOS
sudo apt-get install redis-server  # Ubuntu

# Start Redis
redis-server
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Run migrations
alembic upgrade head

# Seed demo data
python scripts/seed_data.py

# Start API server
uvicorn app.main:app --reload

# Start Celery worker (in another terminal)
celery -A app.worker worker --loglevel=info
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
```

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/shadowit_radar
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
```

## Development Workflow

### Code Quality
```bash
# Backend
make format  # Format with black and isort
make lint    # Lint with flake8 and mypy
make test    # Run pytest with coverage

# Frontend
npm run format  # Format with prettier
npm run lint    # Lint with ESLint
npm run test    # Run Jest tests
```

### Database Migrations
```bash
# Create new migration
make migrate-create msg="description"

# Apply migrations
make migrate
```

### Testing
```bash
# Run all tests
make test

# Run specific test file
cd backend && pytest tests/test_auth.py -v

# Run frontend tests
cd frontend && npm run test
```

## Troubleshooting

### Database Issues
If you encounter database constraint errors during seeding:
```bash
make clean-db  # Remove SQLite database
make migrate   # Recreate tables
make seed      # Add demo data
```

### Frontend Module Errors
If you see missing module errors, ensure all components are properly created:
- ThemeProvider should exist in `components/theme-provider.tsx`
- Toaster component should exist in `components/ui/toaster.tsx`

### Python 3.13 Issues
- SQLAlchemy 2.0.36+ is required for Python 3.13 compatibility
- email-validator package is required for Pydantic EmailStr types

### Common Issues

1. **Database connection errors**
   - Ensure PostgreSQL is running
   - Check DATABASE_URL in .env
   - Verify database exists

2. **Redis connection errors**
   - Ensure Redis is running
   - Check REDIS_URL in .env

3. **Migration errors**
   - Drop and recreate database
   - Run `alembic upgrade head`

4. **Frontend build errors**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

### Getting Help

- Check logs: `docker-compose logs <service-name>`
- View API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/health/ready

## Next Steps

- [Security Configuration](SECURITY.md)
- [API Documentation](API.md)
- [Deployment Guide](DEPLOY.md)
