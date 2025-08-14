import redis
import structlog
from app.config import settings
from app.database import get_db
from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

logger = structlog.get_logger()
health_router = APIRouter()


@health_router.get("/live")
async def liveness_check():
    """Kubernetes liveness probe"""
    return {"status": "alive", "service": "shadow-it-radar-api"}


@health_router.get("/ready")
async def readiness_check(db: Session = Depends(get_db)):
    """Kubernetes readiness probe - checks dependencies"""
    health_status = {
        "status": "ready",
        "service": "shadow-it-radar-api",
        "checks": {}
    }

    # Check database
    try:
        db.execute(text("SELECT 1"))
        health_status["checks"]["database"] = "healthy"
    except Exception as e:
        logger.error("database_health_check_failed", error=str(e))
        health_status["checks"]["database"] = "unhealthy"
        health_status["status"] = "not_ready"

    # Check Redis
    try:
        redis_client = redis.from_url(settings.redis_url)
        redis_client.ping()
        health_status["checks"]["redis"] = "healthy"
    except Exception as e:
        logger.error("redis_health_check_failed", error=str(e))
        health_status["checks"]["redis"] = "unhealthy"
        health_status["status"] = "not_ready"

    # Return appropriate status code
    status_code = 200 if health_status["status"] == "ready" else 503

    return health_status
