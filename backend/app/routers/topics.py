from fastapi import APIRouter
from fastapi import HTTPException

from app.data import STAGES
from app.topic_guides import get_topic_guide

router = APIRouter(prefix="/topics", tags=["topics"])


@router.get("")
async def get_topics() -> list[dict]:
    topics = []
    for stage in STAGES:
        for topic in stage["topics"]:
            topics.append({"stage_name": stage["name"], **topic})
    return topics


@router.get("/{topic_id}")
async def get_topic(topic_id: str) -> dict:
    try:
        return get_topic_guide(topic_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail="Topic not found") from exc
