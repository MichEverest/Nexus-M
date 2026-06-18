from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/payloads", tags=["Payload Manager"])

class BuildRequest(BaseModel):
    platform: str  # windows, linux, darwin
    lhost: str
    lport: int

@router.post("/generate")
async def generate_agent_config(config: BuildRequest):
    # Genera la configuración limpia para el orquestador
    return {
        "status": "QUEUED",
        "task_id": f"build_task_{config.platform}_{config.lport}",
        "detail": f"Configuración guardada para compilación en {config.platform}"
    }