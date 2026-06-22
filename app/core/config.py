import os

from dotenv import load_dotenv

load_dotenv()


class Settings:

    GROQ_API_KEY = os.getenv("GROQ_API_KEY")

    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "CHANGE_ME"
    )

    ACCESS_TOKEN_EXPIRE_MINUTES = int(
        os.getenv(
            "ACCESS_TOKEN_EXPIRE_MINUTES",
            60
        )
    )

    DATABASE_URL = os.getenv(
        "DATABASE_URL",
        "sqlite:///./enterprise_rag.db"
    )

    CHROMA_DB_PATH = os.getenv(
        "CHROMA_DB_PATH",
        "chroma_db"
    )

    UPLOAD_FOLDER = os.getenv(
        "UPLOAD_FOLDER",
        "uploads"
    )

    MODEL_NAME = os.getenv(
        "MODEL_NAME",
        "all-MiniLM-L6-v2"
    )

    GROQ_MODEL = os.getenv(
        "GROQ_MODEL",
        "llama-3.1-8b-instant"
    )

    ALLOWED_ORIGINS = os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:3000"
    ).split(",")


settings = Settings()