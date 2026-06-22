import chromadb

from sentence_transformers import SentenceTransformer

from app.config import (
    CHROMA_DB_PATH,
    MODEL_NAME,
)


COLLECTION_NAME = "enterprise_rag"


client = chromadb.PersistentClient(
    path=CHROMA_DB_PATH
)


collection = client.get_or_create_collection(
    name=COLLECTION_NAME
)


model = SentenceTransformer(
    MODEL_NAME
)


def search_documents(
    query: str,
    n_results: int = 3,
):
    """
    Search the vector database and return the
    most relevant document chunks.
    """

    try:

        query_embedding = model.encode(
            query,
            normalize_embeddings=True
        ).tolist()

        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
        )

        documents = results.get(
            "documents",
            [[]]
        )[0]

        metadatas = results.get(
            "metadatas",
            [[]]
        )[0]

        distances = results.get(
            "distances",
            [[]]
        )[0]

        final_results = []

        for doc, meta, distance in zip(
            documents,
            metadatas,
            distances
        ):

            final_results.append(

                {
                    "text": doc,

                    "source": meta.get(
                        "source",
                        "Unknown"
                    ),

                    "chunk_id": meta.get(
                        "chunk_id",
                        -1
                    ),

                    "score": round(
                        float(distance),
                        4
                    ),
                }

            )

        return final_results

    except Exception as e:

        print(
            f"Search Error: {e}"
        )

        return []