from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_users():
    """Get users in organization"""
    return {"message": "Users endpoint - TODO: Implement"}

@router.post("/")
async def create_user():
    """Create new user"""
    return {"message": "Create user endpoint - TODO: Implement"}
