#!/bin/bash

# Shadow IT Radar Setup Script
# This script checks dependencies and sets up the development environment

set -e  # Exit on any error

echo "🚀 Shadow IT Radar Setup"
echo "========================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check system dependencies
echo "Checking system dependencies..."

# Check for Python
if command_exists python3; then
    PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
    print_status "Python found: $PYTHON_VERSION"
else
    print_error "Python 3 not found!"
    echo "Please install Python 3.12+ from https://python.org or use:"
    echo "  macOS: brew install python@3.12"
    echo "  Ubuntu: sudo apt-get install python3.12 python3.12-venv python3.12-dev"
    exit 1
fi

# Check for Node.js
if command_exists node; then
    NODE_VERSION=$(node --version)
    print_status "Node.js found: $NODE_VERSION"
else
    print_error "Node.js not found!"
    echo "Please install Node.js 18+ from https://nodejs.org or use:"
    echo "  macOS: brew install node"
    echo "  Ubuntu: sudo apt-get install nodejs npm"
    exit 1
fi

# Check for npm
if command_exists npm; then
    NPM_VERSION=$(npm --version)
    print_status "npm found: $NPM_VERSION"
else
    print_error "npm not found! Please install npm."
    exit 1
fi

# Check for PostgreSQL (optional)
if command_exists psql; then
    PSQL_VERSION=$(psql --version | cut -d' ' -f3)
    print_status "PostgreSQL found: $PSQL_VERSION"
else
    print_warning "PostgreSQL not found - you'll need it for local development"
    echo "Install with:"
    echo "  macOS: brew install postgresql@16"
    echo "  Ubuntu: sudo apt-get install postgresql-16 postgresql-client-16"
fi

# Check for Redis (optional)
if command_exists redis-server; then
    print_status "Redis found"
else
    print_warning "Redis not found - you'll need it for local development"
    echo "Install with:"
    echo "  macOS: brew install redis"
    echo "  Ubuntu: sudo apt-get install redis-server"
fi

# Check for Docker (optional)
if command_exists docker; then
    print_status "Docker found"
    if command_exists docker-compose; then
        print_status "Docker Compose found"
    else
        print_warning "Docker Compose not found - install for easier setup"
    fi
else
    print_warning "Docker not found - install for easier setup"
fi

echo ""
echo "Setting up Python backend..."

# Backend setup
cd backend

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
    print_status "Virtual environment created"
else
    print_status "Virtual environment already exists"
fi

# Activate virtual environment and install dependencies
echo "Installing Python dependencies..."
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
print_status "Python dependencies installed"

# Setup pre-commit hooks
echo "Setting up pre-commit hooks..."
pre-commit install
print_status "Pre-commit hooks installed"

cd ..

echo ""
echo "Setting up Node.js frontend..."

# Frontend setup
cd frontend

# Install dependencies
echo "Installing Node.js dependencies..."
npm install
print_status "Node.js dependencies installed"

cd ..

echo ""
echo "Creating environment files..."

# Copy environment files
if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    print_status "Backend .env file created"
else
    print_warning "Backend .env file already exists"
fi

if [ ! -f "frontend/.env.local" ]; then
    cp frontend/.env.example frontend/.env.local
    print_status "Frontend .env.local file created"
else
    print_warning "Frontend .env.local file already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start PostgreSQL and Redis (or use Docker: 'docker-compose up -d postgres redis')"
echo "2. Run migrations: 'make migrate'"
echo "3. Seed demo data: 'make seed'"
echo "4. Start the application: 'make run'"
echo ""
echo "Or use Docker for everything: 'make run'"
echo ""
echo "Demo credentials:"
echo "  - Admin: admin@demo.com / password"
echo "  - Analyst: analyst@demo.com / password"
echo "  - Viewer: viewer@demo.com / password"
