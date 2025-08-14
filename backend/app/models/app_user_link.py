from app.database import Base
from sqlalchemy import Column, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class AppUserLink(Base):
    __tablename__ = "app_user_links"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    discovered_app_id = Column(Integer, ForeignKey("discovered_apps.id"), nullable=False)
    user_email = Column(String(255), nullable=False, index=True)
    first_seen_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    last_seen_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    usage_count = Column(Integer, default=1)

    # Relationships
    organization = relationship("Organization")
    discovered_app = relationship("DiscoveredApp", backref="user_links")

    def __repr__(self):
        return f"<AppUserLink(id={self.id}, app_id={self.discovered_app_id}, user='{self.user_email}')>"
