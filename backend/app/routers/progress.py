from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.data import STAGES
from app.database import get_db
from app.models import UserProgress

router = APIRouter(prefix="/progress", tags=["progress"])

DEFAULT_COMPLETED_TOPIC_IDS = [
    "topic-linear-algebra",
    "topic-calculus",
    "topic-probability",
]


class ProgressUpdate(BaseModel):
    completed_topic_ids: list[str]


def _total_topics() -> int:
    return sum(len(stage["topics"]) for stage in STAGES)


def _known_topic_ids() -> set[str]:
    return {topic["id"] for stage in STAGES for topic in stage["topics"]}


def _seed_progress_if_empty(db: Session) -> None:
    has_any_progress = db.scalar(select(UserProgress.topic_id).limit(1))
    if has_any_progress:
        return

    for topic_id in DEFAULT_COMPLETED_TOPIC_IDS:
        db.add(UserProgress(topic_id=topic_id, completed=1))
    db.commit()


@router.get("")
async def get_progress(db: Session = Depends(get_db)) -> dict:
    _seed_progress_if_empty(db)
    completed_topic_ids = list(
        db.scalars(select(UserProgress.topic_id).where(UserProgress.completed == 1)).all()
    )
    completed_count = len(completed_topic_ids)
    total_topics = _total_topics()
    return {
        "completed_topic_ids": completed_topic_ids,
        "completed_count": completed_count,
        "total_topics": total_topics,
        "completion_percent": round((completed_count / total_topics) * 100) if total_topics else 0,
    }


@router.post("")
async def update_progress(
    payload: ProgressUpdate,
    db: Session = Depends(get_db),
) -> dict:
    valid_topic_ids = [topic_id for topic_id in payload.completed_topic_ids if topic_id in _known_topic_ids()]

    db.query(UserProgress).delete()
    for topic_id in valid_topic_ids:
        db.add(UserProgress(topic_id=topic_id, completed=1))
    db.commit()

    return await get_progress(db)
