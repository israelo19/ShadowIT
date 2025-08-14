import structlog
from app.config import settings
from celery import Celery

logger = structlog.get_logger()

# Create Celery app
celery_app = Celery(
    "shadow-it-radar",
    broker=settings.redis_url,
    backend=settings.redis_url,
    include=["app.tasks.ingestion", "app.tasks.risk_scoring", "app.tasks.reporting"]
)

# Celery configuration
celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_routes={
        "app.tasks.ingestion.*": {"queue": "ingestion"},
        "app.tasks.risk_scoring.*": {"queue": "risk_scoring"},
        "app.tasks.reporting.*": {"queue": "reporting"},
    },
    task_default_queue="default",
    worker_prefetch_multiplier=1,
    task_acks_late=True,
    worker_max_tasks_per_child=1000,
)

# Task result backend settings
celery_app.conf.result_expires = 3600  # 1 hour

if __name__ == "__main__":
    celery_app.start()
