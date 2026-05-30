"use client";

import { useState } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");

  async function analyzeCV() {
    setResult("Analyzing...");

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resume,
        jobDescription,
      }),
    });

    const data = await response.json();

    setResult(data.result);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6">
        AI CV Analyzer
      </h1>

      <textarea
        className="border bg-white p-4 w-full max-w-2xl h-40 mb-4 rounded"
        placeholder="Paste the job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <textarea
        className="border bg-white p-4 w-full max-w-2xl h-40 mb-4 rounded"
        placeholder="Paste the resume here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <button
        onClick={analyzeCV}
        className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
      >
        Analyze CV
      </button>

      <div className="bg-white border rounded p-6 mt-6 max-w-2xl whitespace-pre-wrap">
        {result}
      </div>
    </main>
  );
}
