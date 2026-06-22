from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os

from app.rag.loaders.pdf_loader import load_pdf_text
from app.rag.chunking.recursive_chunker import chunk_text

router = APIRouter()


class ChunkRequest(BaseModel):
    filename: str


@router.post("/chunk")
async def chunk_pdf(request: ChunkRequest):

    file_path = os.path.join("uploads", request.filename)

    if not os.path.exists(file_path):

        raise HTTPException(
            status_code=404,
            detail="File not found."
        )

    try:

        text = load_pdf_text(file_path)

        chunks = chunk_text(text)

        return {
            "filename": request.filename,
            "total_text_characters": len(text),
            "total_chunks": len(chunks),
            "chunks_preview": chunks[:3]
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )