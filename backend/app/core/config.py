import os
import os
from dotenv import load_dotenv

load_dotenv()  # Loads variables from .env into environment

class Settings:
    # Database connection string. 
    # Change 'postgres' and 'password' to your local PostgreSQL credentials.
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://postgres:admin123@localhost:5432/securestack")
    
    # JWT Security settings
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-super-secret-development-key")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

settings = Settings()