"use client";

import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";

export default function Page() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    const trimmed = topic.trim();
    if (!trimmed) {
      setError("Please enter a topic to continue.");
      setExplanation("");
      return;
    }

    setError("");
    setExplanation("");
    setLoading(true);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to generate explanation. Please try again.");
        return;
      }

      setExplanation(data.explanation || "");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">AI Study Explainer</h1>
        <p className="mb-8 text-gray-600">
          Enter any study topic and get a simple, student-friendly explanation.
        </p>

        <div className="mb-8">
          <TopicInput
            topic={topic}
            onTopicChange={setTopic}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>

        <ExplanationCard
          topic={topic.trim()}
          explanation={explanation}
          loading={loading}
          error={error}
        />
      </div>
    </main>
  );
}
