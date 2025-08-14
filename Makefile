# Variables
SHELL := /bin/bash
.PHONY: help setup format lint test migrate seed run clean

# Help target
help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# Setup
setup: ## Initial project setup
	@echo "Setting up Shadow IT Radar..."
	@echo "Checking Python installation..."
	@which python3 >/dev/null 2>&1 || (echo "❌ Python 3 not found. Please install Python 3.12+ first." && exit 1)
	@echo "Installing backend dependencies..."
	cd backend && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt
	@echo "Installing frontend dependencies..."
	@which node >/dev/null 2>&1 || (echo "❌ Node.js not found. Please install Node.js 18+ first." && exit 1)
	cd frontend && npm install
	@echo "Setting up pre-commit hooks..."
	cd backend && source venv/bin/activate && pre-commit install
	@echo "Creating environment files..."
	cp backend/.env.example backend/.env || echo "⚠️  .env already exists, skipping..."
	cp frontend/.env.example frontend/.env.local || echo "⚠️  .env.local already exists, skipping..."
	@echo "✅ Setup complete! Run 'make migrate && make seed && make run' to start."

# Development
format: ## Format code
	@echo "Formatting backend code..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m black . && python3 -m isort .; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "Formatting frontend code..."
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run format; \
	else \
		echo "❌ Node modules not found. Run 'make setup' first."; exit 1; \
	fi

lint: ## Lint code
	@echo "Linting backend code..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m flake8 . && python3 -m mypy .; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "Linting frontend code..."
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run lint; \
	else \
		echo "❌ Node modules not found. Run 'make setup' first."; exit 1; \
	fi

test: ## Run tests
	@echo "Running backend tests..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m pytest --cov=app --cov-report=term-missing; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "Running frontend tests..."
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run test; \
	else \
		echo "❌ Node modules not found. Run 'make setup' first."; exit 1; \
	fi

test-coverage: ## Run tests with coverage report
	@echo "Running backend tests with coverage..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m pytest --cov=app --cov-report=html --cov-report=term-missing; \
		echo "Coverage report generated at backend/htmlcov/index.html"; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi

# Database
migrate: ## Run database migrations
	@echo "Running database migrations..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && DATABASE_URL="sqlite:///./shadowit_radar.db" python3 -m alembic upgrade head; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi

migrate-create: ## Create new migration
	@echo "Creating new migration: $(msg)"
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m alembic revision --autogenerate -m "$(msg)"; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi

seed: ## Seed database with demo data
	@echo "Seeding database with demo data..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 scripts/seed_data.py; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi

clean-db: ## Reset database (remove SQLite file)
	@echo "Removing SQLite database..."
	cd backend && rm -f shadowit_radar.db
	@echo "Database removed. Run 'make migrate && make seed' to recreate."

# Running
run: ## Start all services locally
	docker-compose up --build

run-dev: ## Start development servers
	@echo "Starting Redis and PostgreSQL..."
	docker-compose up -d postgres redis
	@echo "Starting backend services..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m uvicorn app.main:app --reload --port 8000 & \
		cd backend && source venv/bin/activate && python3 -m celery -A app.worker worker --loglevel=info & \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "Starting frontend..."
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run dev & \
	else \
		echo "❌ Node modules not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "All services started. Visit http://localhost:3000"

run-local: ## Start development servers locally (SQLite, no Docker)
	@echo "Starting backend services..."
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && DATABASE_URL="sqlite:///./shadowit_radar.db" python3 -m uvicorn app.main:app --reload --port 8000 & \
		echo "Backend started on http://localhost:8000"; \
	else \
		echo "❌ Virtual environment not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "Starting frontend..."
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run dev & \
		echo "Frontend started on http://localhost:3000"; \
	else \
		echo "❌ Node modules not found. Run 'make setup' first."; exit 1; \
	fi
	@echo "All services started locally."
	@echo "- Frontend: http://localhost:3000"
	@echo "- Backend API: http://localhost:8000"
	@echo "- API Docs: http://localhost:8000/docs"
	@echo "Press Ctrl+C to stop all services"

stop: ## Stop all services
	docker-compose down
	pkill -f uvicorn || true
	pkill -f celery || true

# Cleanup
clean: ## Clean up generated files
	cd backend && rm -rf venv __pycache__ .pytest_cache htmlcov .coverage
	cd frontend && rm -rf .next node_modules
	docker-compose down -v --remove-orphans
	docker system prune -f

# Docker
build: ## Build Docker images
	docker-compose build

push: ## Push Docker images (requires registry setup)
	docker-compose push

# Infrastructure
tf-init: ## Initialize Terraform
	cd infra && terraform init

tf-plan: ## Plan Terraform changes
	cd infra && terraform plan

tf-apply: ## Apply Terraform changes
	cd infra && terraform apply

# CI/CD helpers
ci-test: ## Run CI tests
	@if [ -d "backend/venv" ]; then \
		cd backend && source venv/bin/activate && python3 -m pytest --cov=app --cov-report=xml; \
	else \
		cd backend && python3 -m pytest --cov=app --cov-report=xml; \
	fi
	@if [ -d "frontend/node_modules" ]; then \
		cd frontend && npm run test:ci; \
	else \
		echo "❌ Node modules not found for frontend tests."; \
	fi

ci-build: ## Build for CI
	cd backend && docker build -t shadow-it-radar-backend .
	cd frontend && docker build -t shadow-it-radar-frontend .
