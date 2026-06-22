from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.database import get_db
from app.auth.chat_models import ChatHistory
from app.auth.security import get_current_user

router = APIRouter(prefix="/history")


@router.get("/")
def history(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    chats = (

        db.query(ChatHistory)

        .filter(
            ChatHistory.user_email == current_user["sub"]
        )

        .order_by(
            ChatHistory.created_at.desc()
        )

        .all()

    )

    return chats