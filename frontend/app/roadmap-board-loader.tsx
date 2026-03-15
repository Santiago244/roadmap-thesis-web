"use client";

import { useEffect, useState } from "react";

import {
  fallbackProgress,
  fallbackReadiness,
  fallbackRoadmap,
} from "./fallback-data";
import { getProgress, getReadiness, getRoadmap } from "./lib";
import { RoadmapBoard } from "./roadmap-board";
import type {
  ProgressResponse,
  ReadinessResponse,
  RoadmapResponse,
} from "./types";

type DashboardData = {
  roadmap: RoadmapResponse;
  readiness: ReadinessResponse;
  progress: ProgressResponse;
};

const initialData: DashboardData = {
  roadmap: fallbackRoadmap,
  readiness: fallbackReadiness,
  progress: fallbackProgress,
};

export function RoadmapBoardLoader() {
  const [data, setData] = useState<DashboardData>(initialData);

  useEffect(() => {
    let active = true;

    async function load() {
      const [roadmap, readiness, progress] = await Promise.all([
        getRoadmap(),
        getReadiness(),
        getProgress(),
      ]);

      if (!active) {
        return;
      }

      setData({ roadmap, readiness, progress });
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  return (
    <RoadmapBoard
      progress={data.progress}
      readiness={data.readiness}
      roadmap={data.roadmap}
    />
  );
}
