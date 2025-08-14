import enum

from app.database import Base
from sqlalchemy import Column, DateTime
from sqlalchemy import Enum as SQLEnum
from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class AppStatus(str, enum.Enum):
    UNREVIEWED = "unreviewed"
    APPROVED = "approved"
    DENIED = "denied"


class AppCategory(str, enum.Enum):
    PRODUCTIVITY = "productivity"
    COMMUNICATION = "communication"
    STORAGE = "storage"
    DEVELOPMENT = "development"
    MARKETING = "marketing"
    FINANCE = "finance"
    HR = "hr"
    SECURITY = "security"
    ANALYTICS = "analytics"
    OTHER = "other"


class DiscoveredApp(Base):
    __tablename__ = "discovered_apps"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    name = Column(String(255), nullable=False, index=True)
    category = Column(SQLEnum(AppCategory), default=AppCategory.OTHER)
    vendor_domain = Column(String(255), index=True)
    first_seen_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    last_seen_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    usage_frequency = Column(String(20), default="unknown")  # low, medium, high, unknown
    connected_users_count = Column(Integer, default=0)
    status = Column(SQLEnum(AppStatus), default=AppStatus.UNREVIEWED, nullable=False)

    # Relationships
    organization = relationship("Organization", backref="discovered_apps")

    def __repr__(self):
        return f"<DiscoveredApp(id={self.id}, name='{self.name}', status='{self.status}')>"
