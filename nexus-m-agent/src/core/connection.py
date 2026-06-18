import socket
import time

class AgentConnection:
    def __init__(self, host: str, port: int):
        self.host = host
        self.port = port
        self.socket = None

    def connect(self):
        """Intenta establecer conexión con el servidor de control central."""
        while True:
            try:
                self.socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                self.socket.connect((self.host, self.port))
                print("[+] Conexión de red establecida con el nodo central.")
                return self.socket
            except socket.error:
                print("[-] Servidor no alcanzable. Reintentando en 5 segundos...")
                time.sleep(5)

    def close(self):
        if self.socket:
            try:
                self.socket.close()
            except:
                pass