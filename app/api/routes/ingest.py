from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os

from app.rag.loaders.pdf_loader import load_pdf_text
from app.rag.chunking.recursive_chunker import chunk_text
from app.rag.embeddings.embedding_provider import create_embeddings
from app.rag.vectorstore.chroma_store import store_embeddings

router = APIRouter()


class IngestRequest(BaseModel):
    filename: str


@router.post("/ingest")
async def ingest_pdf(request: IngestRequest):

    file_path = os.path.join("uploads", request.filename)

    if not os.path.exists(file_path):

        raise HTTPException(
            status_code=404,
            detail="File not found."
        )

    try:

        text = load_pdf_text(file_path)

        chunks = chunk_text(text)

        embeddings = create_embeddings(chunks)

        stored_count = store_embeddings(
            chunks,
            embeddings,
            request.filename
        )

        return {
            "filename": request.filename,
            "total_chunks": len(chunks),
            "stored_embeddings": stored_count,
            "message": "Document ingested successfully"
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )