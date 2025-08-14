from typing import List, Optional

import structlog
from app.api.v1.routes.auth import get_current_user
from app.database import get_db
from app.models.discovered_app import AppStatus, DiscoveredApp
from app.models.user import User
from app.schemas.apps import AppCreate, AppResponse, AppUpdate
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

logger = structlog.get_logger()
router = APIRouter()


@router.get("/", response_model=List[AppResponse])
async def get_apps(
    status: Optional[AppStatus] = None,
    risk_min: Optional[int] = Query(None, ge=0, le=100),
    risk_max: Optional[int] = Query(None, ge=0, le=100),
    q: Optional[str] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get discovered applications for the user's organization"""
    query = db.query(DiscoveredApp).filter(DiscoveredApp.org_id == current_user.org_id)

    # Apply filters
    if status:
        query = query.filter(DiscoveredApp.status == status)

    if q:
        query = query.filter(DiscoveredApp.name.ilike(f"%{q}%"))

    # Apply pagination
    apps = query.offset(skip).limit(limit).all()

    return [AppResponse.from_orm(app) for app in apps]


@router.get("/{app_id}", response_model=AppResponse)
async def get_app(
    app_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific application"""
    app = db.query(DiscoveredApp).filter(
        DiscoveredApp.id == app_id,
        DiscoveredApp.org_id == current_user.org_id
    ).first()

    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    return AppResponse.from_orm(app)


@router.post("/{app_id}/approve")
async def approve_app(
    app_id: int,
    comment: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Approve an application"""
    # Check permissions (only admin and analysts can approve)
    if current_user.role not in ["org_admin", "security_analyst"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")

    app = db.query(DiscoveredApp).filter(
        DiscoveredApp.id == app_id,
        DiscoveredApp.org_id == current_user.org_id
    ).first()

    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    app.status = AppStatus.APPROVED
    db.commit()

    logger.info("app_approved", app_id=app_id, user_id=current_user.id, comment=comment)

    return {"message": "Application approved", "status": app.status}


@router.post("/{app_id}/deny")
async def deny_app(
    app_id: int,
    comment: str,  # Required for deny
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Deny an application"""
    # Check permissions
    if current_user.role not in ["org_admin", "security_analyst"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")

    app = db.query(DiscoveredApp).filter(
        DiscoveredApp.id == app_id,
        DiscoveredApp.org_id == current_user.org_id
    ).first()

    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    app.status = AppStatus.DENIED
    db.commit()

    logger.info("app_denied", app_id=app_id, user_id=current_user.id, comment=comment)

    return {"message": "Application denied", "status": app.status}


@router.post("/{app_id}/risk/recalculate")
async def recalculate_risk(
    app_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Trigger AI risk recalculation for an app"""
    app = db.query(DiscoveredApp).filter(
        DiscoveredApp.id == app_id,
        DiscoveredApp.org_id == current_user.org_id
    ).first()

    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    # TODO: Trigger Celery task for risk scoring
    logger.info("risk_recalculation_triggered", app_id=app_id, user_id=current_user.id)

    return {"message": "Risk recalculation started", "app_id": app_id}
