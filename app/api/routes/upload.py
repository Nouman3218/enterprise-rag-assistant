from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
import os
import shutil

from app.auth.security import get_current_user

from app.rag.loaders.pdf_loader import load_pdf_text
from app.rag.chunking.recursive_chunker import chunk_text
from app.rag.embeddings.embedding_provider import create_embeddings
from app.rag.vectorstore.chroma_store import store_embeddings

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    try:

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        text = load_pdf_text(file_path)

        chunks = chunk_text(text)

        embeddings = create_embeddings(chunks)

        store_embeddings(
            chunks,
            embeddings,
            file.filename
        )

        return {
            "filename": file.filename,
            "message": "File uploaded and ingested successfully"
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )