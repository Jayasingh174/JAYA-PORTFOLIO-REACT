import os
from pathlib import Path

from dotenv import load_dotenv
from pydantic_settings import BaseSettings, SettingsConfigDict

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BASE_DIR / '.env', extra='ignore')

    DATABASE_URL: str = os.getenv('DATABASE_URL', 'sqlite:///./portfolio.db')
    SECRET_KEY: str = os.getenv('SECRET_KEY', 'dev-secret-key')
    SMTP_HOST: str = os.getenv('SMTP_HOST', 'smtp.localhost')
    SMTP_PORT: int = int(os.getenv('SMTP_PORT', '587'))
    SMTP_USERNAME: str = os.getenv('SMTP_USERNAME', '')
    SMTP_PASSWORD: str = os.getenv('SMTP_PASSWORD', '')
    EMAIL_FROM: str = os.getenv('EMAIL_FROM', 'no-reply@example.com')


settings = Settings()
