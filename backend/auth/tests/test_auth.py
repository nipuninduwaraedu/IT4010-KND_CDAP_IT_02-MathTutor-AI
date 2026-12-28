import sqlite3

import pytest
from fastapi.testclient import TestClient

from auth.main import app


@pytest.fixture
def db_path(tmp_path, monkeypatch):
    path = tmp_path / "test_auth.db"
    monkeypatch.setenv("AUTH_DB_PATH", str(path))
    return path


@pytest.fixture
def client(db_path):
    with TestClient(app) as test_client:
        yield test_client


def register(client, email="student@example.com", password="password123", role="student"):
    return client.post(
        "/auth/register",
        json={"name": "Test User", "email": email, "password": password, "role": role},
    )


def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_register_returns_token_and_user(client):
    response = register(client)
    assert response.status_code == 201
    body = response.json()
    assert body["token"]
    assert body["user"]["role"] == "student"
    assert "password" not in body["user"]


def test_password_is_stored_hashed(client, db_path):
    register(client, password="password123")
    conn = sqlite3.connect(db_path)
    (stored,) = conn.execute("SELECT password_hash FROM users").fetchone()
    conn.close()
    assert stored != "password123"
    assert stored.startswith("$2")


def test_duplicate_email_rejected(client):
    register(client)
    assert register(client).status_code == 409


def test_login_success(client):
    register(client, role="teacher")
    response = client.post(
        "/auth/login",
        json={"email": "student@example.com", "password": "password123"},
    )
    assert response.status_code == 200
    assert response.json()["user"]["role"] == "teacher"
    assert response.json()["token"]


def test_login_wrong_password(client):
    register(client)
    response = client.post(
        "/auth/login",
        json={"email": "student@example.com", "password": "wrong-password"},
    )
    assert response.status_code == 401


def test_register_validation_errors(client):
    response = client.post(
        "/auth/register",
        json={"name": "  ", "email": "not-an-email", "password": "short", "role": "admin"},
    )
    assert response.status_code == 422
