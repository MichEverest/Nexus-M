from fastapi import APIRouter
from typing import List

router = APIRouter(prefix="/exfiltration", tags=["File Management"])

@router.get("/files", response_model=List[dict])
async def list_retrieved_logs():
    # Devuelve el inventario de reportes de logs guardados en el servidor
    return [
        {"file_id": "log_001.txt", "node": "SRV-DATACENTER", "size_kb": 45, "date": "2026-06-18"},
        {"file_id": "sysconfig_backup.json", "node": "DESKTOP-MICHI", "size_kb": 12, "date": "2026-06-18"}
    ]