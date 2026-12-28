"""Boilerplate health endpoint for the recommendation module.

NOT mounted automatically. The owner adds the two lines shown in BOILERPLATE_SETUP.md to main.py.
TODO: <owner> - recommendation module owner: extend the response if needed.
"""

from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"module": "recommendation", "status": "ok"}
