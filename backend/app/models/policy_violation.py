import enum

from app.database import Base
from sqlalchemy import JSON, Column, DateTime
from sqlalchemy import Enum as SQLEnum
from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class ViolationStatus(str, enum.Enum):
    OPEN = "open"
    SUPPRESSED = "suppressed"
    RESOLVED = "resolved"


class PolicyViolation(Base):
    __tablename__ = "policy_violations"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    policy_id = Column(Integer, ForeignKey("policies.id"), nullable=False)
    discovered_app_id = Column(Integer, ForeignKey("discovered_apps.id"), nullable=False)
    details_json = Column(JSON, default=dict)  # Violation details
    status = Column(SQLEnum(ViolationStatus), default=ViolationStatus.OPEN, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    resolved_at = Column(DateTime(timezone=True))

    # Relationships
    organization = relationship("Organization")
    policy = relationship("Policy", backref="violations")
    discovered_app = relationship("DiscoveredApp", backref="violations")

    def __repr__(self):
        return f"<PolicyViolation(id={self.id}, policy_id={self.policy_id}, status='{self.status}')>"
