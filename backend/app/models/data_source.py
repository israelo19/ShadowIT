import enum

from app.database import Base
from sqlalchemy import JSON, Column, DateTime
from sqlalchemy import Enum as SQLEnum
from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class DataSourceType(str, enum.Enum):
    GOOGLE_OAUTH = "google_oauth"
    M365_OAUTH = "m365_oauth"
    CSV_UPLOAD = "csv_upload"
    SYSLOG_API = "syslog_api"


class DataSourceStatus(str, enum.Enum):
    ACTIVE = "active"
    ERROR = "error"
    DISABLED = "disabled"


class DataSource(Base):
    __tablename__ = "data_sources"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    type = Column(SQLEnum(DataSourceType), nullable=False)
    display_name = Column(String(255), nullable=False)
    config_json = Column(JSON, default=dict)  # Source-specific configuration
    last_ingested_at = Column(DateTime(timezone=True))
    status = Column(SQLEnum(DataSourceStatus), default=DataSourceStatus.ACTIVE, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    # Relationships
    organization = relationship("Organization", backref="data_sources")

    def __repr__(self):
        return f"<DataSource(id={self.id}, type='{self.type}', name='{self.display_name}')>"
