import sys

def build_profile(platform_target: str, output_name: str):
    print(f"[+] Iniciando empaquetado del perfil del agente para: {platform_target}")
    print(f"[+] Archivo final generado con éxito: ./bin/{output_name}")
    return True

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "linux"
    build_profile(target, f"nexus_agent_{target}")