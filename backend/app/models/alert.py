import enum

from app.database import Base
from sqlalchemy import Column, DateTime
from sqlalchemy import Enum as SQLEnum
from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class AlertType(str, enum.Enum):
    POLICY_VIOLATION = "policy_violation"
    HIGH_RISK_APP = "high_risk_app"
    NEW_APP_DETECTED = "new_app_detected"
    OAUTH_REVOKED = "oauth_revoked"
    SUSPICIOUS_ACTIVITY = "suspicious_activity"


class AlertSeverity(str, enum.Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class AlertStatus(str, enum.Enum):
    NEW = "new"
    ACKNOWLEDGED = "acknowledged"
    CLOSED = "closed"


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    type = Column(SQLEnum(AlertType), nullable=False)
    severity = Column(SQLEnum(AlertSeverity), nullable=False)
    title = Column(String(255), nullable=False)
    body = Column(Text, nullable=False)
    status = Column(SQLEnum(AlertStatus), default=AlertStatus.NEW, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    closed_at = Column(DateTime(timezone=True))

    # Relationships
    organization = relationship("Organization", backref="alerts")

    def __repr__(self):
        return f"<Alert(id={self.id}, type='{self.type}', severity='{self.severity}', status='{self.status}')>"
