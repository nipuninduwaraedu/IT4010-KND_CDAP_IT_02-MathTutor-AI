import sqlite3
import uuid
from contextlib import closing

from fastapi import APIRouter, HTTPException, status

from .db import connect
from .schemas import LoginRequest, RegisterRequest, TokenResponse, UserOut
from .security import create_token, hash_password, verify_password

# TODO: <owner> - auth owner: add refresh tokens, password reset and a "me" endpoint as needed.
router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(body: RegisterRequest) -> TokenResponse:
    user_id = str(uuid.uuid4())
    name = body.name.strip()
    email = body.email.strip().lower()
    password_hash = hash_password(body.password)

    with closing(connect()) as conn, conn:
        try:
            conn.execute(
                "INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)",
                (user_id, name, email, password_hash, body.role),
            )
        except sqlite3.IntegrityError:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email already exists.",
            )

    user = UserOut(id=user_id, name=name, email=email, role=body.role)
    return TokenResponse(token=create_token(user_id, body.role), user=user)


@router.post("/login", response_model=TokenResponse)
def login(body: LoginRequest) -> TokenResponse:
    email = body.email.strip().lower()

    with closing(connect()) as conn:
        row = conn.execute(
            "SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
            (email,),
        ).fetchone()

    if row is None or not verify_password(body.password, row["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    user = UserOut(id=row["id"], name=row["name"], email=row["email"], role=row["role"])
    return TokenResponse(token=create_token(row["id"], row["role"]), user=user)
