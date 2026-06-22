from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.auth.schemas import Token
from app.auth.database import get_db
from app.auth.schemas import UserRegister, UserLogin
from app.auth.auth_service import (
    create_user,
    authenticate_user
)
from app.auth.security import create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register")
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    created = create_user(db, user)

    if created is None:
        raise HTTPException(
            status_code=400,
            detail="Email already registered."
        )

    return {
        "message": "Registration successful."
    }


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = authenticate_user(
        db,
        user.email,
        user.password
    )

    if db_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        )

    token = create_access_token(
        {
            "sub": db_user.email
        }
    )

    return Token(
    access_token=token,
    token_type="bearer"
)