"use client";

import Link from "next/link";
import { useState, useTransition } from "react";

import { saveProgress } from "./lib";
import { papersReviewItems } from "./papers-data";
import type { ProgressResponse, ReadinessResponse, RoadmapResponse } from "./types";

type Props = {
  roadmap: RoadmapResponse;
  readiness: ReadinessResponse;
  progress: ProgressResponse;
};

export function RoadmapBoard({ roadmap, readiness, progress }: Props) {
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(
    progress.completed_topic_ids,
  );
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [isPending, startTransition] = useTransition();

  const allTopics = roadmap.stages.flatMap((stage) => stage.topics);
  const completionPercent =
    allTopics.length === 0
      ? 0
      : Math.round((completedTopicIds.length / allTopics.length) * 100);

  const nextTopic =
    allTopics.find(
      (topic) =>
        !completedTopicIds.includes(topic.id) &&
        topic.prerequisites.every((item) => completedTopicIds.includes(item)),
    ) ?? null;

  const toggleTopic = (topicId: string) => {
    const updatedTopicIds = completedTopicIds.includes(topicId)
      ? completedTopicIds.filter((item) => item !== topicId)
      : [...completedTopicIds, topicId];

    setCompletedTopicIds(updatedTopicIds);
    setSaveState("saving");

    startTransition(async () => {
      const persisted = await saveProgress(updatedTopicIds);
      setCompletedTopicIds(persisted.completed_topic_ids);
      setSaveState("saved");
    });
  };

  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Deployable MVP</p>
        <h1>AMC Thesis Roadmap</h1>
        <p className="lede">
          A website that walks you step by step through the exact concepts and
          projects you need in order to be fully ready for thesis questions on
          Automatic Modulation Classification.
        </p>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Overall Progress</span>
          <strong>{completionPercent}%</strong>
          <p>
            {completedTopicIds.length} of {allTopics.length} roadmap topics are
            complete
          </p>
        </article>
        <article className="stat-card">
          <span>Readiness</span>
          <strong>{readiness.overall_score}%</strong>
          <p>Current estimate of proof-day preparation strength</p>
        </article>
        <article className="stat-card">
          <span>Next Topic</span>
          <strong>{nextTopic?.name ?? "Everything complete"}</strong>
          <p>
            {nextTopic
              ? "This is the next topic unlocked by your prerequisites."
              : "Your current roadmap is fully checked off."}
          </p>
        </article>
      </section>

      <section className="save-banner">
        <span>{isPending || saveState === "saving" ? "Saving progress..." : "Progress synced"}</span>
      </section>

      <section className="panel accent">
        <div className="panel-heading">
          <h2>Thesis Focus</h2>
          <span>Main research problem</span>
        </div>
        <p>{readiness.thesis_focus}</p>
      </section>

      <section className="grid">
        <section className="panel">
          <div className="panel-heading">
            <h2>Step-by-Step Roadmap</h2>
            <span>Mark topics complete as you learn</span>
          </div>
          <div className="stage-list">
            {roadmap.stages.map((stage) => {
              const stageCompleted = stage.topics.filter((topic) =>
                completedTopicIds.includes(topic.id),
              ).length;

              return (
                <article className="stage-card" key={stage.id}>
                  <div className="stage-meta">{stage.estimated_weeks} weeks</div>
                  <h3>{stage.name}</h3>
                  <p>{stage.goal}</p>
                  <p className="stage-progress">
                    {stageCompleted}/{stage.topics.length} topics completed
                  </p>

                  <div className="topic-list">
                    {stage.topics.map((topic) => {
                      const isCompleted = completedTopicIds.includes(topic.id);
                      const isUnlocked = topic.prerequisites.every((item) =>
                        completedTopicIds.includes(item),
                      );

                      return (
                        <label
                          className={`topic-item ${isCompleted ? "done" : ""} ${!isUnlocked && !isCompleted ? "locked" : ""}`}
                          key={topic.id}
                        >
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            disabled={!isUnlocked && !isCompleted}
                            onChange={() => toggleTopic(topic.id)}
                          />
                          <span>
                            <strong>
                              <Link className="topic-link" href={`/topics/${topic.id}`}>
                                {topic.name}
                              </Link>
                            </strong>
                            <small>{topic.proof_day_relevance}</small>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {stage.projects.length > 0 ? (
                    <div className="project-list">
                      {stage.projects.map((project) => {
                        const unlocked = project.unlock_topic_ids.every((topicId) =>
                          completedTopicIds.includes(topicId),
                        );

                        return (
                          <article
                            className={`project-card ${unlocked ? "unlocked" : ""}`}
                            key={project.id}
                          >
                            <div className="project-head">
                              <h4>{project.name}</h4>
                              <span>{unlocked ? "Unlocked" : "Locked"}</span>
                            </div>
                            <p>{project.description}</p>
                          </article>
                        );
                      })}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <div className="stack">
          <section className="panel">
            <div className="panel-heading">
              <h2>Readiness Areas</h2>
              <span>Defense preparation snapshot</span>
            </div>
            <div className="readiness-list">
              {readiness.areas.map((area) => (
                <article className="readiness-item" key={area.name}>
                  <div className="readiness-head">
                    <h3>{area.name}</h3>
                    <span>{area.score}%</span>
                  </div>
                  <div className="meter">
                    <div style={{ width: `${area.score}%` }} />
                  </div>
                  <p>{area.rationale}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <h2>Thesis Competencies</h2>
              <span>What your projects must prove</span>
            </div>
            <div className="competency-cards">
              {roadmap.competencies.map((competency) => (
                <article className="competency-card" key={competency.id}>
                  <h3>{competency.name}</h3>
                  <p>{competency.description}</p>
                  <small>{competency.thesis_link}</small>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="panel papers-panel">
        <div className="panel-heading">
          <h2>Papers Review</h2>
          <span>PDF reading inventory for the thesis</span>
        </div>
        <div className="papers-list">
          {papersReviewItems.map((paper) => (
            <article className="paper-card" key={paper.fileName}>
              <h3>{paper.title}</h3>
              <p>{paper.description}</p>
              <small>{paper.fileName}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
