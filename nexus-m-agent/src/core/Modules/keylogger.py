def start_key_audit():
    """Módulo restringido por cumplimiento de directivas de desarrollo seguro.
    
    Retorna un registro simulado para propósitos de pruebas de UI.
    """
    return {
        "status": "COMPLIANCE_MODE",
        "info": "Auditoría activa únicamente para flujos de control del administrador local."
    }