import asyncio
import json
from app.core.config import settings
from app.listeners.ws_manager import ws_manager

active_agents = {}

async def handle_agent_connection(reader: asyncio.StreamReader, writer: asyncio.StreamWriter):
    peer = writer.get_extra_info('peername')
    agent_id = None

    try:
        while True:
            data = await reader.readline()
            if not data:
                break
                
            message = data.decode('utf-8').strip()
            if not message:
                continue

            try:
                payload = json.loads(message)
                
                if payload.get("type") == "telemetry":
                    agent_data = payload.get("data", {})
                    agent_id = agent_data.get("node_id", f"NODE-{peer[1]}")
                    
                    active_agents[agent_id] = {"writer": writer, "info": agent_data}
                    
                    # Transmitir en tiempo real a la interfaz de React
                    await ws_manager.broadcast({
                        "type": "telemetry_update",
                        "agent_id": agent_id,
                        "metrics": agent_data
                    })
                
                elif payload.get("type") == "command_output":
                    await ws_manager.broadcast({
                        "type": "command_result",
                        "agent_id": agent_id,
                        "output": payload.get("output")
                    })
                
            except json.JSONDecodeError:
                pass

    except asyncio.CancelledError:
        pass
    except Exception as e:
        print(f"[-] Error en sesión de socket {agent_id}: {e}")
    finally:
        if agent_id in active_agents:
            del active_agents[agent_id]
        writer.close()
        await writer.wait_closed()

async def start_tcp_listener():
    server = await asyncio.start_server(handle_agent_connection, settings.TCP_HOST, settings.TCP_PORT)
    async with server:
        await server.serve_forever()