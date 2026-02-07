import os
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    # Application
    APP_NAME: str = "Trial Threat Predictor API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # Database
    DATABASE_URL: str = "sqlite+aiosqlite:///./trial_threat.db"
    
    # AI / LLM
    # Ollama (Local)
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "llama3.2"
    
    # Groq (Cloud)
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    GROQ_BASE_URL: str = "https://api.groq.com/openai/v1"
    GROQ_MODEL: str = "llama3-70b-8192"
    
    # ML Model
    MODEL_PATH: str = "backend/models/threat_predictor_v1.pkl"
    
    # External API (Simulated)
    EXTERNAL_TRIAL_API_URL: str = "https://api.clinicaltrials.gov/v2/studies"
    
    class Config:
        env_file = ".env"

@lru_cache()
def get_settings():
    return Settings()