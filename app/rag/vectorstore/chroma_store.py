import uuid

import chromadb

from app.config import CHROMA_DB_PATH


COLLECTION_NAME = "enterprise_rag"


client = chromadb.PersistentClient(
    path=CHROMA_DB_PATH
)


collection = client.get_or_create_collection(
    name=COLLECTION_NAME
)


def store_embeddings(
    chunks,
    embeddings,
    filename,
):
    """
    Store document chunks and their embeddings
    in ChromaDB.
    """

    ids = []

    metadatas = []

    for index, chunk in enumerate(chunks):

        ids.append(str(uuid.uuid4()))

        metadatas.append(
            {
                "source": filename,
                "chunk_id": index,
            }
        )

    collection.add(
        ids=ids,
        embeddings=embeddings,
        documents=chunks,
        metadatas=metadatas,
    )

    return len(ids)