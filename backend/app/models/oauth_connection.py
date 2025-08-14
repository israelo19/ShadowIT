import enum

from app.database import Base
from sqlalchemy import JSON, Column, DateTime
from sqlalchemy import Enum as SQLEnum
from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class OauthProvider(str, enum.Enum):
    GOOGLE = "google"
    MICROSOFT = "microsoft"


class ConnectionStatus(str, enum.Enum):
    ACTIVE = "active"
    EXPIRED = "expired"
    ERROR = "error"
    REVOKED = "revoked"


class OauthConnection(Base):
    __tablename__ = "oauth_connections"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    provider = Column(SQLEnum(OauthProvider), nullable=False)
    tenant_id = Column(String(255))  # For Microsoft, or Google domain
    scopes = Column(JSON, default=list)  # List of granted scopes
    status = Column(SQLEnum(ConnectionStatus), default=ConnectionStatus.ACTIVE, nullable=False)
    access_token = Column(String(1000))  # Encrypted in production
    refresh_token = Column(String(1000))  # Encrypted in production
    expires_at = Column(DateTime(timezone=True))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    # Relationships
    organization = relationship("Organization", backref="oauth_connections")

    def __repr__(self):
        return f"<OauthConnection(id={self.id}, provider='{self.provider}', status='{self.status}')>"
