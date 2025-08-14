from datetime import datetime
from typing import Optional

from app.models.user import UserRole
from pydantic import BaseModel, EmailStr


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str
    organization_name: str
    region: Optional[str] = "US"


class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    role: UserRole
    org_id: int
    avatar_url: Optional[str] = None
    last_login_at: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str
    expires_in: int


class TokenData(BaseModel):
    user_id: Optional[int] = None
    org_id: Optional[int] = None
