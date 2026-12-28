"""Boilerplate health endpoint for the misconception detection module.

NOT mounted automatically. The owner adds the two lines shown in BOILERPLATE_SETUP.md to main.py.
TODO: <owner> - misconception detection owner: extend the response if needed.
"""

from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, str]:
    return {"module": "misconception_detection", "status": "ok"}
