from app.api.v1.routes import (
    alerts,
    apps,
    auth,
    organizations,
    policies,
    reports,
    users,
)
from fastapi import APIRouter

api_router = APIRouter()

# Include all route modules
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(organizations.router, prefix="/org", tags=["organizations"])
api_router.include_router(apps.router, prefix="/apps", tags=["applications"])
api_router.include_router(policies.router, prefix="/policies", tags=["policies"])
api_router.include_router(alerts.router, prefix="/alerts", tags=["alerts"])
api_router.include_router(reports.router, prefix="/reports", tags=["reports"])
