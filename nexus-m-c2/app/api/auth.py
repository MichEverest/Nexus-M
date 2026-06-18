from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel

router = APIRouter(prefix="/auth", tags=["Authentication"])

class LoginSchema(BaseModel):
    username: str
    password: str

@router.post("/login")
async def login(data: LoginSchema):
    # Autenticación administrativa local para tu entorno de desarrollo
    if data.username == "operator" and data.password == "NexusSecure2026!":
        return {"access_token": "nexus_session_token_approved", "token_type": "bearer"}
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Credenciales de operador incorrectas"
    )