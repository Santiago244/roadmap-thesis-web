import { fallbackRoadmap } from "./fallback-data";
import type { TopicDetail } from "./types";

const guideMap: Record<
  string,
  Pick<TopicDetail, "checkpoints" | "completion_criteria" | "defense_questions">
> = {
  "topic-linear-algebra": {
    checkpoints: [
      "Explain vectors, matrices, and multiplication clearly.",
      "Work through eigenvalues and eigenvectors.",
      "Connect matrix operations to ML computations.",
    ],
    completion_criteria: [
      "Solve small exercises correctly.",
      "Explain where linear algebra appears in ML.",
      "Summarize the topic in defense-ready language.",
    ],
    defense_questions: [
      "Why is linear algebra important for ML?",
      "What do eigenvalues represent?",
      "How do matrices appear in neural networks?",
    ],
  },
};

export function getFallbackTopicDetail(topicId: string): TopicDetail | null {
  for (const stage of fallbackRoadmap.stages) {
    for (const topic of stage.topics) {
      if (topic.id === topicId) {
        const guide =
          guideMap[topicId] ?? {
            checkpoints: [
              "Review the core theory.",
              "Explain the concept in your own words.",
              "Connect the topic directly to your thesis.",
            ],
            completion_criteria: [
              "You can explain the topic without notes.",
              "You can apply it in the AMC context.",
              "You can answer one defense-style question about it.",
            ],
            defense_questions: [
              "How does this topic support your thesis?",
              "Why does this concept matter in AMC?",
              "How would you explain this to an examiner?",
            ],
          };

        return {
          stage_name: stage.name,
          ...topic,
          ...guide,
        };
      }
    }
  }

  return null;
}
