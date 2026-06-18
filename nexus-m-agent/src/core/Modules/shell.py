import subprocess
import platform

def run_shell_command(command: str) -> str:
    """Ejecuta una instrucción en la línea de comandos del sistema."""
    try:
        # Detectar el tipo de shell según el entorno
        is_not_windows = platform.system() != "Windows"
        
        process = subprocess.run(
            command,
            shell=is_not_windows,
            text=True,
            capture_output=True,
            timeout=10
        )
        
        if process.returncode == 0:
            return process.stdout if process.stdout else "Comando completado (sin salida)."
        else:
            return process.stderr if process.stderr else f"Error. Código: {process.returncode}"
    except subprocess.TimeoutExpired:
        return "Error: Tiempo límite de ejecución excedido (10s)."
    except Exception as e:
        return f"Error de ejecución: {str(e)}"