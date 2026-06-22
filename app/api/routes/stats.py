from fastapi import APIRouter
import os
import chromadb
import traceback

from app.auth.database import SessionLocal
from app.auth.chat_models import ChatHistory

router = APIRouter()

UPLOAD_DIR = "uploads"

# Initialize ChromaDB
try:
    client = chromadb.PersistentClient(path="chroma_db")
    collection = client.get_or_create_collection(
        name="enterprise_rag"
    )
except Exception as e:
    print("ChromaDB Error:", e)
    collection = None


@router.get("/stats")
async def get_stats():
    try:
        # ==========================
        # Documents
        # ==========================
        documents = 0

        if os.path.exists(UPLOAD_DIR):
            documents = len([
                f for f in os.listdir(UPLOAD_DIR)
                if f.endswith(".pdf")
            ])

        # ==========================
        # Chunks
        # ==========================
        chunks = 0

        if collection:
            try:
                chunks = collection.count()
            except Exception as e:
                print("Chunk Error:", e)

        # ==========================
        # Chats
        # ==========================
        chats = 0

        try:
            db = SessionLocal()
            chats = db.query(ChatHistory).count()
            db.close()
        except Exception as e:
            print("Database Error:", e)

        # ==========================
        # Storage
        # ==========================
        total_size = 0

        if os.path.exists(UPLOAD_DIR):

            for file in os.listdir(UPLOAD_DIR):

                path = os.path.join(UPLOAD_DIR, file)

                if os.path.isfile(path):
                    total_size += os.path.getsize(path)

        storage = round(total_size / (1024 * 1024), 2)

        return {
            "documents": documents,
            "chunks": chunks,
            "chats": chats,
            "storage": f"{storage} MB"
        }

    except Exception as e:
        print(traceback.format_exc())

        return {
            "status": "error",
            "message": str(e)
        }