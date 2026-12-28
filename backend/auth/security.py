"""Password hashing (bcrypt) and access tokens (JWT, HS256)."""

import datetime as dt
import os

import bcrypt
import jwt

ALGORITHM = "HS256"
TOKEN_TTL = dt.timedelta(hours=8)
DEV_SECRET = "dev-only-insecure-secret-change-me-before-sharing"


def _secret() -> str:
    # TODO: <owner> - set AUTH_SECRET in the environment for any shared deployment.
    return os.environ.get("AUTH_SECRET", DEV_SECRET)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, password_hash: str) -> bool:
    return bcrypt.checkpw(password.encode("utf-8"), password_hash.encode("utf-8"))


def create_token(user_id: str, role: str) -> str:
    now = dt.datetime.now(dt.timezone.utc)
    payload = {"sub": user_id, "role": role, "iat": now, "exp": now + TOKEN_TTL}
    return jwt.encode(payload, _secret(), algorithm=ALGORITHM)
