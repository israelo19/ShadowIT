# Shadow IT Radar

A production-grade, multi-tenant SaaS web application for detecting and managing unapproved SaaS usage (Shadow IT) across organizations.

## Features

- **Multi-source SaaS Detection**: OAuth connections, CSV uploads, API feeds
- **AI-Powered Risk Scoring**: GPT-5 integration with rules engine
- **Approval Workflows**: Risk assessment and remediation playbooks
- **Multi-tenant RBAC**: Organization-based security with audit trails
- **Executive Reporting**: Analytics and compliance dashboards

## Tech Stack

- **Backend**: Python 3.12, FastAPI, SQLAlchemy, Celery, Redis
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Database**: PostgreSQL 16 with Alembic migrations
- **Auth**: OAuth2 SSO (Google/Microsoft) + JWT/Magic Links
- **AI**: OpenAI GPT-5 for risk scoring
- **Infrastructure**: Docker, Terraform, AWS ECS

## Quick Start

```bash
# Setup and run the application
make setup
make migrate
make seed
make run
```

Visit http://localhost:3000 to access the application.

## Default Demo Credentials

- **Admin**: admin@demo.com / password
- **Analyst**: analyst@demo.com / password
- **Viewer**: viewer@demo.com / password

## Project Structure

```
├── frontend/          # Next.js application
├── backend/           # FastAPI application
├── infra/            # Terraform infrastructure
├── docs/             # Documentation
├── docker-compose.yml # Local development setup
└── Makefile          # Development commands
```

## Documentation

See the `/docs` directory for detailed documentation:

- [Setup Guide](docs/SETUP.md)
- [Deployment](docs/DEPLOY.md)
- [Security](docs/SECURITY.md)
- [API Reference](docs/API.md)
- [AI Integration](docs/AI.md)
- [Architecture](docs/ARCHITECTURE.md)
