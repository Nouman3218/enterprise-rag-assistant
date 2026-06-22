import uuid

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.auth.database import get_db
from app.auth.chat_models import ChatHistory
from app.auth.security import get_current_user

from app.rag.pipelines.chat_pipeline import generate_answer

router = APIRouter()


class ChatRequest(BaseModel):

    query: str

    session_id: str | None = None


@router.post("/chat")
async def chat(
    request: ChatRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:

        session_id = request.session_id

        if not session_id:

            session_id = str(uuid.uuid4())

        previous_messages = (

            db.query(ChatHistory)

            .filter(
                ChatHistory.user_email == current_user["sub"],
                ChatHistory.session_id == session_id
            )

            .order_by(
                ChatHistory.created_at.asc()
            )

            .all()

        )

        history = []

        for item in previous_messages:

            history.append(
                {
                    "question": item.question,
                    "answer": item.answer,
                }
            )

        result = generate_answer(
            query=request.query,
            history=history
        )

        chat = ChatHistory(

            user_email=current_user["sub"],

            session_id=session_id,

            title=request.query[:40],

            question=request.query,

            answer=result["answer"]

        )

        db.add(chat)

        db.commit()

        return {

            "session_id": session_id,

            "answer": result["answer"],

            "sources": result["sources"]

        }

    except Exception as e:

        raise HTTPException(

            status_code=500,

            detail=str(e)

        )