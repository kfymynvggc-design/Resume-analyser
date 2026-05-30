"use client";

import { FormEvent, useState } from "react";

type AnalysisResult = {
  score: number;
  recommendations: string;
  keywords: string[];
};

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [jobDetails, setJobDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume_text: resumeText, job_description: jobDetails }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze resume");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/20">
        <h1 className="text-4xl font-semibold">CV Analyzer</h1>
        <p className="mt-3 text-slate-400">
          Paste your CV and the job title or description, then get a score and tailored recommendations.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Resume text</label>
            <textarea
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-sm text-slate-100 shadow-inner focus:border-sky-500 focus:outline-none"
              rows={12}
              value={resumeText}
              onChange={(event) => setResumeText(event.target.value)}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Job title / description</label>
            <textarea
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-sm text-slate-100 shadow-inner focus:border-sky-500 focus:outline-none"
              rows={6}
              value={jobDetails}
              onChange={(event) => setJobDetails(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze CV"}
          </button>
        </form>

        {error ? (
          <div className="mt-6 rounded-2xl bg-rose-950/80 p-4 text-sm text-rose-200">{error}</div>
        ) : null}

        {result ? (
          <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Analysis result</h2>
                <p className="mt-1 text-slate-400">Score, recommendations, and keyword suggestions.</p>
              </div>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-sky-300">Score: {result.score.toFixed(1)}</span>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-lg font-semibold">Recommendations</h3>
                <p className="mt-2 text-slate-300 whitespace-pre-line">{result.recommendations}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Suggested keywords</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.keywords.map((keyword) => (
                    <span key={keyword} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-sky-200">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
