from datetime import datetime
from typing import List, Optional

from app.models.discovered_app import AppCategory, AppStatus
from pydantic import BaseModel


class AppResponse(BaseModel):
    id: int
    name: str
    category: AppCategory
    vendor_domain: Optional[str]
    first_seen_at: datetime
    last_seen_at: datetime
    usage_frequency: str
    connected_users_count: int
    status: AppStatus

    class Config:
        from_attributes = True


class AppCreate(BaseModel):
    name: str
    category: AppCategory = AppCategory.OTHER
    vendor_domain: Optional[str] = None


class AppUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[AppCategory] = None
    vendor_domain: Optional[str] = None
    status: Optional[AppStatus] = None


class AppUserLinkResponse(BaseModel):
    id: int
    user_email: str
    first_seen_at: datetime
    last_seen_at: datetime
    usage_count: int

    class Config:
        from_attributes = True


class RiskScoreResponse(BaseModel):
    id: int
    score_int: int
    vector_json: dict
    llm_rationale_text: Optional[str]
    calculated_at: datetime
    model_version: str

    class Config:
        from_attributes = True
