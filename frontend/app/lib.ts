import { fallbackProgress, fallbackReadiness, fallbackRoadmap } from "./fallback-data";
import type {
  ProgressResponse,
  ReadinessResponse,
  RoadmapResponse,
  TopicDetail,
} from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getRoadmap(): Promise<RoadmapResponse> {
  return safeFetch("/roadmap", fallbackRoadmap);
}

export function getReadiness(): Promise<ReadinessResponse> {
  return safeFetch("/readiness", fallbackReadiness);
}

export function getProgress(): Promise<ProgressResponse> {
  return safeFetch("/progress", fallbackProgress);
}

export async function saveProgress(
  completedTopicIds: string[],
): Promise<ProgressResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed_topic_ids: completedTopicIds,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to save progress");
    }

    return (await response.json()) as ProgressResponse;
  } catch {
    return {
      completed_topic_ids: completedTopicIds,
      completed_count: completedTopicIds.length,
      total_topics: fallbackProgress.total_topics,
      completion_percent:
        fallbackProgress.total_topics === 0
          ? 0
          : Math.round((completedTopicIds.length / fallbackProgress.total_topics) * 100),
    };
  }
}

export function getTopic(topicId: string, fallback: TopicDetail): Promise<TopicDetail> {
  return safeFetch(`/topics/${topicId}`, fallback);
}
