from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os

from app.rag.loaders.pdf_loader import load_pdf_text

router = APIRouter()


class ExtractRequest(BaseModel):
    filename: str


@router.post("/extract")
async def extract_pdf(request: ExtractRequest):

    file_path = os.path.join("uploads", request.filename)

    if not os.path.exists(file_path):

        raise HTTPException(
            status_code=404,
            detail="File not found."
        )

    try:

        text = load_pdf_text(file_path)

        return {
            "filename": request.filename,
            "text_preview": text[:1000],
            "total_characters": len(text)
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )