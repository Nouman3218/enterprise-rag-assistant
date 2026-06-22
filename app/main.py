from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_ORIGINS

from app.auth.database import Base, engine
from app.auth.models import User
from app.auth.chat_models import ChatHistory

from app.api.routes.upload import router as upload_router
from app.api.routes.extract import router as extract_router
from app.api.routes.chunk import router as chunk_router
from app.api.routes.embed import router as embed_router
from app.api.routes.ingest import router as ingest_router
from app.api.routes.search import router as search_router
from app.api.routes.chat import router as chat_router
from app.api.routes.documents import router as documents_router
from app.api.routes.health import router as health_router
from app.api.routes.stats import router as stats_router
from app.api.routes.auth import router as auth_router
from app.api.routes.history import router as history_router


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Enterprise RAG Assistant",
    version="1.0.0",
    description="AI Powered Enterprise RAG Assistant"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(upload_router)
app.include_router(extract_router)
app.include_router(chunk_router)
app.include_router(embed_router)
app.include_router(ingest_router)
app.include_router(search_router)
app.include_router(chat_router)
app.include_router(documents_router)
app.include_router(health_router)
app.include_router(stats_router)
app.include_router(auth_router)
app.include_router(history_router)


@app.get("/")
async def root():
    return {
        "status": "running",
        "application": "Enterprise RAG Assistant",
        "version": "1.0.0"
    }