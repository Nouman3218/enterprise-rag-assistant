from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.rag.retrieval.search import search_documents

router = APIRouter()


class SearchRequest(BaseModel):
    query: str


@router.post("/search")
async def search(request: SearchRequest):

    try:

        results = search_documents(request.query)

        return {
            "query": request.query,
            "results": results
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )