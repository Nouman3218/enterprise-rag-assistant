from fastapi import APIRouter, HTTPException, Depends
import os
import chromadb

from app.auth.security import get_current_user

router = APIRouter()

UPLOAD_DIR = "uploads"

client = chromadb.PersistentClient(path="chroma_db")
collection = client.get_or_create_collection(
    name="enterprise_rag"
)


@router.get("/documents")
async def get_documents(
    current_user=Depends(get_current_user)
):

    if not os.path.exists(UPLOAD_DIR):
        return {
            "documents": []
        }

    files = [
        file
        for file in os.listdir(UPLOAD_DIR)
        if file.endswith(".pdf")
    ]

    return {
        "documents": files
    }


@router.delete("/documents/{filename}")
async def delete_document(
    filename: str,
    current_user=Depends(get_current_user)
):

    file_path = os.path.join(UPLOAD_DIR, filename)

    if not os.path.exists(file_path):

        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    os.remove(file_path)

    results = collection.get()

    ids_to_delete = []

    for i, metadata in enumerate(results["metadatas"]):

        if metadata.get("source") == filename:

            ids_to_delete.append(results["ids"][i])

    if ids_to_delete:

        collection.delete(ids=ids_to_delete)

    return {
        "message": f"{filename} deleted successfully."
    }