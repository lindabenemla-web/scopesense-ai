"use client";

import { useState } from "react";
import type { AnalysisInput, AnalysisResult } from "@/types/analysis";
import BriefForm from "@/components/BriefForm";
import AnalysisOutput from "@/components/AnalysisOutput";
import Header from "@/components/Header";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAnalyze(input: AnalysisInput) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error("Analysis failed. Please try again.");
      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0d0d1a 0%, #111128 50%, #0d1a1a 100%)" }}>
      <Header />
      <main className="max-w-6xl mx-auto px-4 pb-20">
        <BriefForm onAnalyze={handleAnalyze} loading={loading} />
        {error && (
          <div className="mt-6 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm">
            {error}
          </div>
        )}
        {(loading || result) && (
          <AnalysisOutput result={result} loading={loading} />
        )}
      </main>
    </div>
  );
}
