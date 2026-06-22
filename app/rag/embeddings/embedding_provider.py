from sentence_transformers import SentenceTransformer

from app.config import MODEL_NAME


# Load the embedding model only once when the application starts
model = SentenceTransformer(MODEL_NAME)


def create_embeddings(texts):
    """
    Generate vector embeddings for one or more text chunks.
    """

    if isinstance(texts, str):
        texts = [texts]

    embeddings = model.encode(
        texts,
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    return embeddings.tolist()