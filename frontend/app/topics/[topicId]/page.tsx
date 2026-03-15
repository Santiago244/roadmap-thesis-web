import Link from "next/link";
import { notFound } from "next/navigation";

import { getTopic } from "../../lib";
import { getFallbackTopicDetail } from "../../topic-detail-data";

type PageProps = {
  params: Promise<{
    topicId: string;
  }>;
};

export default async function TopicPage({ params }: PageProps) {
  const { topicId } = await params;
  const fallback = getFallbackTopicDetail(topicId);

  if (!fallback) {
    notFound();
  }

  const topic = await getTopic(topicId, fallback);

  return (
    <main className="page-shell topic-page">
      <section className="hero">
        <p className="eyebrow">{topic.stage_name}</p>
        <h1>{topic.name}</h1>
        <p className="lede">{topic.description}</p>
      </section>

      <section className="topic-header-grid">
        <article className="stat-card">
          <span>Difficulty</span>
          <strong>{topic.difficulty}</strong>
          <p>Expected challenge level for this topic.</p>
        </article>
        <article className="stat-card">
          <span>Estimated Time</span>
          <strong>{topic.estimated_hours}h</strong>
          <p>Suggested focused study time to finish this section.</p>
        </article>
        <article className="stat-card">
          <span>Proof-Day Link</span>
          <strong>High</strong>
          <p>{topic.proof_day_relevance}</p>
        </article>
      </section>

      <section className="grid">
        <section className="panel">
          <div className="panel-heading">
            <h2>Knowledge Checkpoints</h2>
            <span>What you should understand</span>
          </div>
          <ul className="detail-list">
            {topic.checkpoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <h2>Completion Criteria</h2>
            <span>When this topic is truly done</span>
          </div>
          <ul className="detail-list">
            {topic.completion_criteria.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </section>

      <section className="panel accent">
        <div className="panel-heading">
          <h2>Defense Questions</h2>
          <span>Practice these before marking complete</span>
        </div>
        <ul className="detail-list">
          {topic.defense_questions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="topic-actions">
        <Link className="back-link" href="/">
          Back to roadmap
        </Link>
      </section>
    </main>
  );
}
