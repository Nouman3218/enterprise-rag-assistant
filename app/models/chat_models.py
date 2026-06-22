from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.auth.database import Base


class ChatHistory(Base):

    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)

    user_email = Column(String, index=True)

    title = Column(String)

    question = Column(Text)

    answer = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )