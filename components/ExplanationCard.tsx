"use client";

interface ExplanationCardProps {
  topic: string;
  explanation: string;
  loading: boolean;
  error: string;
}

export default function ExplanationCard({
  topic,
  explanation,
  loading,
  error,
}: ExplanationCardProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-gray-500">Generating explanation…</p>
        <div className="mt-4 flex gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        <p className="font-medium">Error</p>
        <p className="mt-1">{error}</p>
      </div>
    );
  }

  if (!explanation) {
    return null;
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="mb-2 text-sm font-medium text-indigo-600">Topic: {topic}</p>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">Explanation</h3>
      <p className="whitespace-pre-wrap text-gray-700">{explanation}</p>
    </div>
  );
}
