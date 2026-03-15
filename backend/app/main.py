import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import init_db
from app.routers.projects import router as projects_router
from app.routers.progress import router as progress_router
from app.routers.readiness import router as readiness_router
from app.routers.roadmap import router as roadmap_router
from app.routers.topics import router as topics_router


app = FastAPI(
    title="AMC Thesis Roadmap API",
    description="API for generating and tracking an AMC thesis preparation roadmap.",
    version="0.1.0",
)

cors_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in cors_origins if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(roadmap_router)
app.include_router(topics_router)
app.include_router(projects_router)
app.include_router(progress_router)
app.include_router(readiness_router)


@app.on_event("startup")
async def on_startup() -> None:
    init_db()


@app.get("/")
async def root() -> dict[str, str]:
    return {
        "name": "AMC Thesis Roadmap API",
        "status": "ok",
        "focus": "Automatic Modulation Classification thesis preparation",
    }


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
