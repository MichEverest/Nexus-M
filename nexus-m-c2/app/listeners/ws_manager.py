from fastapi import WebSocket
from typing import List, Dict

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        # Diccionario para guardar qué agente está viendo cada conexión
        # { websocket: agent_id }
        self.subscriptions: Dict[WebSocket, str] = {}

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        if websocket in self.subscriptions:
            del self.subscriptions[websocket]

    # Nueva función: El cliente se suscribe a un agente específico
    def subscribe_to_agent(self, websocket: WebSocket, agent_id: str):
        self.subscriptions[websocket] = agent_id

    # Enviar datos solo a quien está suscrito al agente que envió el dato
    async def send_to_subscriber(self, agent_id: str, message: dict):
        for connection, sub_id in self.subscriptions.items():
            if sub_id == agent_id:
                try:
                    await connection.send_json(message)
                except Exception:
                    pass

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass

ws_manager = ConnectionManager()