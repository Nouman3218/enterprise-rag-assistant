from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os

from app.rag.loaders.pdf_loader import load_pdf_text
from app.rag.chunking.recursive_chunker import chunk_text
from app.rag.embeddings.embedding_provider import create_embeddings

router = APIRouter()


class EmbedRequest(BaseModel):
    filename: str


@router.post("/embed")
async def embed_pdf(request: EmbedRequest):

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

        return {
            "filename": request.filename,
            "total_chunks": len(chunks),
            "total_embeddings": len(embeddings),
            "embedding_dimension": len(embeddings[0]) if embeddings else 0,
            "sample_embedding_first_5_values": embeddings[0][:5] if embeddings else []
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )