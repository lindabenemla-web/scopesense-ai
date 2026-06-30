"use client";

import type { AnalysisResult } from "@/types/analysis";
import ClarityScore from "./ClarityScore";
import RiskBadge from "./RiskBadge";
import SkeletonCard from "./SkeletonCard";

interface Props {
  result: AnalysisResult | null;
  loading: boolean;
}

const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "24px",
};

function CardTitle({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-base">{icon}</span>
      <h3 className="font-semibold text-white text-sm">{title}</h3>
    </div>
  );
}

function BulletList({ items, color = "#a5b4fc" }: { items: string[]; color?: string }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: "#c8c8e0" }}>
          <span style={{ color, flexShrink: 0, marginTop: "1px" }}>›</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AnalysisOutput({ result, loading }: Props) {
  if (loading) {
    return (
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="shimmer rounded-full"
            style={{ width: 8, height: 8 }}
          />
          <span className="text-sm" style={{ color: "#8888aa" }}>Analyzing brief...</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white font-semibold text-lg">Analysis Results</h2>
        <RiskBadge level={result.riskLevel} />
      </div>

      {/* Top row: clarity score spans 1 col, client wants spans 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        {/* 1. Clarity score */}
        <div className="fade-in stagger-1" style={card}>
          <CardTitle icon="🎯" title="Brief clarity score" />
          <ClarityScore score={result.clarityScore} />
        </div>

        {/* 2. Client wants */}
        <div className="fade-in stagger-2 sm:col-span-2" style={card}>
          <CardTitle icon="💡" title="What the client wants" />
          <BulletList items={result.clientWants} color="#a5b4fc" />
        </div>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        {/* 3. Missing info */}
        <div className="fade-in stagger-3" style={card}>
          <CardTitle icon="🔍" title="Missing information" />
          <BulletList items={result.missingInfo} color="#f59e0b" />
        </div>

        {/* 4. Follow-up questions */}
        <div className="fade-in stagger-4" style={card}>
          <CardTitle icon="❓" title="Follow-up questions" />
          <BulletList items={result.followUpQuestions} color="#38bdf8" />
        </div>

        {/* 5. Red flags */}
        <div className="fade-in stagger-5" style={card}>
          <CardTitle icon="🚩" title="Red flags & risks" />
          <BulletList items={result.redFlags} color="#f87171" />
        </div>
      </div>

      {/* Third row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* 6. Estimated effort */}
        <div className="fade-in stagger-6" style={card}>
          <CardTitle icon="⏱️" title="Estimated effort" />
          <p className="text-sm leading-relaxed" style={{ color: "#c8c8e0" }}>{result.estimatedEffort}</p>
        </div>

        {/* 9. Next step */}
        <div className="fade-in stagger-9" style={{
          ...card,
          background: "rgba(99,102,241,0.1)",
          border: "1px solid rgba(99,102,241,0.25)",
        }}>
          <CardTitle icon="✅" title="Recommended next step" />
          <p className="text-sm leading-relaxed font-medium" style={{ color: "#c8c8e0" }}>{result.nextStep}</p>
        </div>
      </div>

      {/* Project plan */}
      <div className="fade-in stagger-7 mb-4" style={card}>
        <CardTitle icon="📋" title="Simple project plan" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          {result.projectPlan.map((phase, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "10px",
                padding: "16px",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold" style={{ color: "#a5b4fc" }}>
                  Phase {i + 1}: {phase.phase}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}
                >
                  {phase.duration}
                </span>
              </div>
              <ul className="space-y-1.5 mt-3">
                {phase.tasks.map((task, j) => (
                  <li key={j} className="text-xs flex gap-2" style={{ color: "#c8c8e0" }}>
                    <span style={{ color: "#6366f1", flexShrink: 0 }}>·</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Reply draft */}
      <div className="fade-in stagger-8" style={card}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-base">✉️</span>
            <h3 className="font-semibold text-white text-sm">Suggested reply draft</h3>
          </div>
          <button
            onClick={() => navigator.clipboard?.writeText(result.replyDraft)}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "7px",
              color: "#8888aa",
              fontSize: "12px",
              padding: "5px 12px",
              cursor: "pointer",
            }}
          >
            Copy
          </button>
        </div>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontSize: "13px",
            lineHeight: "1.75",
            color: "#c8c8e0",
            fontFamily: "inherit",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px",
            padding: "16px",
          }}
        >
          {result.replyDraft}
        </pre>
      </div>
    </div>
  );
}
