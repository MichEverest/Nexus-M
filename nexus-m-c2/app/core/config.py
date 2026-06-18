import os

class Settings:
    PROJECT_NAME: str = "Nexus-M Core"
    API_V1_STR: str = "/api/v1"
    
    TCP_HOST: str = "0.0.0.0"
    TCP_PORT: int = 4444
    
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "postgresql://nexus_operator:SecretPassword123!@localhost:5432/nexus_c2"
    )

settings = Settings()