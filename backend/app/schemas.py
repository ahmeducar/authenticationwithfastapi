from pydantic import BaseModel, EmailStr
from typing import Optional


class UserSignInRequest(BaseModel):
    name: str
    surname: str
    email: EmailStr
    password: str

 
class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    surname: str
    email: str

    class Config:
        from_attributes = True

 
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

