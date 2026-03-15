from fastapi import APIRouter

from app.data import COMPETENCIES, STAGES

router = APIRouter(prefix="/roadmap", tags=["roadmap"])


@router.get("")
async def get_roadmap() -> dict:
    return {
        "focus": "AMC thesis preparation",
        "stages": STAGES,
        "competencies": COMPETENCIES,
    }
