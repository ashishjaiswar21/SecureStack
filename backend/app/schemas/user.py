from pydantic import BaseModel
from typing import Optional

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str
    role: Optional[str] = "user"

class UserResponse(UserBase):
    id: int
    role: str

    # This tells Pydantic to read data even if it's not a standard dict (like an ORM model)
    class Config:
        from_attributes = True