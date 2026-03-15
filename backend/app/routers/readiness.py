from fastapi import APIRouter

from app.data import READINESS_REPORT

router = APIRouter(prefix="/readiness", tags=["readiness"])


@router.get("")
async def get_readiness() -> dict:
    return READINESS_REPORT
