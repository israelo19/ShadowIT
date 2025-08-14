from app.database import Base
from sqlalchemy import JSON, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func


class RemediationPlaybook(Base):
    __tablename__ = "remediation_playbooks"

    id = Column(Integer, primary_key=True, index=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False, index=True)
    name = Column(String(255), nullable=False)
    markdown_steps = Column(Text, nullable=False)  # Markdown formatted steps
    triggers_json = Column(JSON, default=dict)  # When to trigger this playbook
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    # Relationships
    organization = relationship("Organization", backref="remediation_playbooks")

    def __repr__(self):
        return f"<RemediationPlaybook(id={self.id}, name='{self.name}')>"
