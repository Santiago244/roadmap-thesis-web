# Domain Model

## Main Entities

### Topic

- `id`
- `slug`
- `name`
- `description`
- `stage_id`
- `difficulty`
- `estimated_hours`
- `proof_day_relevance`

### Dependency

- `topic_id`
- `prerequisite_topic_id`

### Stage

- `id`
- `slug`
- `name`
- `description`
- `estimated_weeks`
- `goal`

### Project

- `id`
- `slug`
- `name`
- `description`
- `stage_id`
- `estimated_weeks`
- `unlock_topic_ids`
- `competency_ids`

### Competency

- `id`
- `slug`
- `name`
- `description`
- `thesis_link`

### Progress

- `user_id`
- `topic_id`
- `status`
- `mastery_score`
- `last_reviewed_at`

## Proof-Day Readiness Dimensions

The application should eventually calculate readiness in these areas:

- Theory readiness
- Implementation readiness
- Experimentation readiness
- Dataset readiness
- Thesis defense explanation readiness
