from pydantic_settings import BaseSettings
from functools import lru_cache
from pathlib import Path

# Get the backend directory path
BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str
    
    # Security
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1200  # 20 hours
    
    # CORS
    FRONTEND_URL: str
    
    # Admin
    FIRST_ADMIN_EMAIL: str
    FIRST_ADMIN_PASSWORD: str
    
    class Config:
        env_file = str(BASE_DIR / ".env")
        env_file_encoding = 'utf-8'
        case_sensitive = True


@lru_cache()
def get_settings():
    return Settings()
