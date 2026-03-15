from fastapi import APIRouter

from app.data import STAGES

router = APIRouter(prefix="/projects", tags=["projects"])


@router.get("")
async def get_projects() -> list[dict]:
    projects = []
    for stage in STAGES:
        for project in stage["projects"]:
            projects.append({"stage_name": stage["name"], **project})
    return projects
