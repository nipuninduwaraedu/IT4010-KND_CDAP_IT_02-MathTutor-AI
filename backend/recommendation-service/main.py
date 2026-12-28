from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from recommendation.router import router

app = FastAPI(title="Recommendation Module")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

# Health endpoint (boilerplate_health.py). Mounted in this service copy so Docker health checks work.
from recommendation.boilerplate_health import router as health_router  # noqa: E402

app.include_router(health_router)