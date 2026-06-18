import hashlib

def verify_session_token(token: str) -> bool:
    return token == "nexus_session_token_approved"

def integrity_check(data: str) -> str:
    """Genera un hash SHA-256 para verificar que las tramas de red no se corrompan."""
    return hashlib.sha256(data.encode('utf-8')).hexdigest()