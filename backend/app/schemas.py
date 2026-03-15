from pydantic import BaseModel, Field


class Competency(BaseModel):
    id: str
    name: str
    description: str
    thesis_link: str


class Topic(BaseModel):
    id: str
    stage_id: str
    name: str
    description: str
    difficulty: str
    estimated_hours: int
    proof_day_relevance: str
    prerequisites: list[str] = Field(default_factory=list)
    competency_ids: list[str] = Field(default_factory=list)


class Project(BaseModel):
    id: str
    stage_id: str
    name: str
    description: str
    estimated_weeks: int
    unlock_topic_ids: list[str] = Field(default_factory=list)
    competency_ids: list[str] = Field(default_factory=list)


class Stage(BaseModel):
    id: str
    name: str
    description: str
    estimated_weeks: int
    goal: str
    topics: list[Topic] = Field(default_factory=list)
    projects: list[Project] = Field(default_factory=list)


class ReadinessArea(BaseModel):
    name: str
    score: int
    rationale: str


class ReadinessReport(BaseModel):
    thesis_focus: str
    overall_score: int
    areas: list[ReadinessArea]
