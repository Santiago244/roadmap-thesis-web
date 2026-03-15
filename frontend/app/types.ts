export type Competency = {
  id: string;
  name: string;
  description: string;
  thesis_link: string;
};

export type Topic = {
  id: string;
  stage_id: string;
  name: string;
  description: string;
  difficulty: string;
  estimated_hours: number;
  proof_day_relevance: string;
  prerequisites: string[];
  competency_ids: string[];
};

export type TopicDetail = Topic & {
  stage_name: string;
  checkpoints: string[];
  completion_criteria: string[];
  defense_questions: string[];
};

export type Project = {
  id: string;
  stage_id: string;
  name: string;
  description: string;
  estimated_weeks: number;
  unlock_topic_ids: string[];
  competency_ids: string[];
};

export type Stage = {
  id: string;
  name: string;
  description: string;
  estimated_weeks: number;
  goal: string;
  topics: Topic[];
  projects: Project[];
};

export type RoadmapResponse = {
  focus: string;
  stages: Stage[];
  competencies: Competency[];
};

export type ReadinessArea = {
  name: string;
  score: number;
  rationale: string;
};

export type ReadinessResponse = {
  thesis_focus: string;
  overall_score: number;
  areas: ReadinessArea[];
};

export type ProgressResponse = {
  completed_topic_ids: string[];
  completed_count: number;
  total_topics: number;
  completion_percent: number;
};
