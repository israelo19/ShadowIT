# Architecture Overview

Shadow IT Radar is a multi-tenant SaaS platform designed for enterprise security teams to discover, assess, and govern unapproved software usage.

## High-Level Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js Web   │    │   FastAPI API   │    │  PostgreSQL DB  │
│   Frontend      │───▶│   Backend       │───▶│   Primary       │
│                 │    │                 │    │   Storage       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │  Celery Worker  │    │   Redis Cache   │
                       │  Background     │───▶│   & Message     │
                       │  Tasks          │    │   Broker        │
                       └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   OpenAI API    │
                       │   Risk Scoring  │
                       └─────────────────┘
```

## Technology Stack

### Backend Services
- **FastAPI**: High-performance Python API framework
- **SQLAlchemy**: ORM for database interactions
- **Alembic**: Database migration management
- **Celery**: Distributed task queue for background jobs
- **Redis**: Message broker and caching layer
- **PostgreSQL**: Primary data store with JSONB support

### Frontend Application
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern React component library
- **Zustand**: Lightweight state management

### AI & Integration
- **OpenAI GPT-4**: Risk scoring and analysis
- **Google Workspace API**: OAuth app discovery
- **Microsoft Graph API**: Enterprise app enumeration
- **Prometheus**: Metrics collection
- **OpenTelemetry**: Distributed tracing

## Data Flow

### 1. Data Ingestion
```
OAuth Connections ──┐
                   ├──▶ Celery Tasks ──▶ Database
CSV Uploads ───────┤
                   │
API Feeds ─────────┘
```

### 2. Risk Assessment
```
App Metadata ──▶ Heuristic Rules ──┐
                                   ├──▶ Combined Score ──▶ Database
Organization ──▶ AI/LLM Analysis ──┘
Context
```

### 3. User Workflow
```
Discovery ──▶ Risk Scoring ──▶ Review ──▶ Approval/Denial ──▶ Monitoring
```

## Multi-Tenancy Model

### Data Isolation
- **Row-Level Security**: All queries filtered by `org_id`
- **Database Indexes**: Composite indexes on `(org_id, ...)`
- **API Middleware**: JWT validation extracts org context
- **Audit Logging**: All actions tracked per organization

### Tenant Structure
```sql
Organization (tenant boundary)
├── Users (with roles: admin, analyst, viewer)
├── Data Sources (OAuth, CSV, API feeds)
├── Discovered Apps (with risk scores)
├── Policies (custom rules)
├── Alerts (violations & notifications)
└── Audit Logs (compliance trail)
```

## Security Architecture

### Authentication & Authorization
- **JWT Tokens**: Stateless authentication
- **Role-Based Access Control**: Org-level permissions
- **OAuth2 Integration**: Google & Microsoft SSO
- **Magic Links**: Passwordless authentication option

### API Security
- **Rate Limiting**: Redis-backed sliding window
- **Input Validation**: Pydantic schema validation
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Restricted origins
- **Security Headers**: CSP, HSTS, X-Frame-Options

### Data Protection
- **Encryption at Rest**: Database-level encryption
- **TLS in Transit**: HTTPS/WSS everywhere
- **Secrets Management**: Environment variables
- **PII Redaction**: Structured logging with filters

## Scalability Considerations

### Horizontal Scaling
- **Stateless API**: Multiple FastAPI instances
- **Database Sharding**: Tenant-based partitioning
- **CDN Integration**: Static asset distribution
- **Load Balancing**: AWS ALB with health checks

### Performance Optimization
- **Database Indexing**: Query-specific indexes
- **Caching Strategy**: Redis for frequently accessed data
- **Background Processing**: Celery for heavy operations
- **Connection Pooling**: SQLAlchemy pool management

### Monitoring & Observability
- **Health Checks**: Kubernetes liveness/readiness probes
- **Metrics Collection**: Prometheus with custom metrics
- **Distributed Tracing**: OpenTelemetry spans
- **Structured Logging**: JSON logs with correlation IDs

## Deployment Architecture

### AWS Infrastructure
```
Internet ──▶ CloudFront ──▶ ALB ──▶ ECS Services
                                    ├── Frontend (Next.js)
                                    ├── Backend (FastAPI)
                                    └── Worker (Celery)
                                          │
                                          ▼
                               ┌─────────────────┐
                               │  RDS PostgreSQL │
                               │  ElastiCache    │
                               │  Redis          │
                               └─────────────────┘
```

### Container Strategy
- **Multi-stage Builds**: Optimized Docker images
- **Service Separation**: Independent scaling
- **Health Monitoring**: Container health checks
- **Rolling Deployments**: Zero-downtime updates

## AI Integration

### Risk Scoring Pipeline
1. **Heuristic Analysis**: Rule-based risk factors
2. **LLM Enhancement**: GPT-4 contextual analysis
3. **Score Combination**: Weighted final score
4. **Explainability**: Human-readable rationale

### Prompt Engineering
- **System Prompts**: Consistent AI behavior
- **Input Sanitization**: Prevent prompt injection
- **Output Validation**: Structured response parsing
- **Fallback Handling**: Graceful API failures

### Model Management
- **Version Tracking**: Model version in risk scores
- **A/B Testing**: Gradual model rollouts
- **Performance Monitoring**: Score accuracy tracking
- **Cost Optimization**: Token usage monitoring

## Compliance & Audit

### Audit Trail
- **Comprehensive Logging**: All CRUD operations
- **User Attribution**: Actor identification
- **Change Tracking**: Before/after state snapshots
- **Retention Policies**: Configurable data lifecycle

### Compliance Features
- **GDPR Support**: Data export and deletion
- **SOC 2**: Security control implementation
- **RBAC Enforcement**: Principle of least privilege
- **Data Classification**: Sensitive data handling

## Development Practices

### Code Quality
- **Type Safety**: TypeScript and Python type hints
- **Testing Strategy**: Unit, integration, and E2E tests
- **Code Coverage**: 80%+ coverage requirement
- **Static Analysis**: ESLint, flake8, mypy

### CI/CD Pipeline
- **Automated Testing**: All tests run on PR
- **Security Scanning**: Dependency vulnerability checks
- **Build Validation**: Docker image builds
- **Deployment Automation**: Infrastructure as Code

This architecture provides a robust, scalable foundation for enterprise Shadow IT management while maintaining security, compliance, and operational excellence.
