from app.database import Base
from sqlalchemy import JSON, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class RiskScore(Base):
    __tablename__ = "risk_scores"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    discovered_app_id = Column(Integer, ForeignKey("discovered_apps.id"), nullable=False)
    score_int = Column(Integer, nullable=False)  # 0-100
    vector_json = Column(JSON, default=dict)  # Risk vector components
    llm_rationale_text = Column(Text)  # AI explanation
    calculated_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    model_version = Column(String(50), default="1.0")

    # Relationships
    organization = relationship("Organization")
    discovered_app = relationship("DiscoveredApp", backref="risk_scores")

    def __repr__(self):
        return f"<RiskScore(id={self.id}, app_id={self.discovered_app_id}, score={self.score_int})>"
