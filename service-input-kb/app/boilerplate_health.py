"""Boilerplate health endpoint for the knowledge / input module.

NOT mounted automatically. The owner adds the two lines shown in BOILERPLATE_SETUP.md to main.py.
TODO: <owner> - knowledge module owner: extend the response if needed.
"""

from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"module": "knowledge", "status": "ok"}
