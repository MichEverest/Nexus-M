import json

def pack_message(msg_type: str, data: dict) -> bytes:
    """Empaqueta un diccionario en formato JSON listo para enviar por el socket."""
    payload = {
        "type": msg_type,
        "data": data
    }
    return (json.dumps(payload) + "\n").encode('utf-8')

def unpack_message(raw_data: str) -> dict:
    """Decodifica strings entrantes de la red a diccionarios de Python."""
    try:
        return json.loads(raw_data.strip())
    except json.JSONDecodeError:
        return {}