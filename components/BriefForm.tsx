"use client";

import { useState } from "react";
import type { AnalysisInput } from "@/types/analysis";

const SAMPLE: AnalysisInput = {
  message:
    "Hi, I need help improving some Finnish website texts. They were translated with AI but my team says they sound unnatural. Can you help? We also have some ads and emails later, but I'm not sure how much text there is yet. What would your price be? We would need this quite quickly.",
  serviceType: "Copywriting / proofreading",
  deadline: "This week",
  budget: "",
  tone: "Friendly",
};

const cardStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "28px",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "13px",
  fontWeight: 500,
  color: "#aaaacc",
  marginBottom: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px",
  padding: "10px 14px",
  color: "#e8e8f0",
  fontSize: "14px",
  outline: "none",
  transition: "border-color 0.2s",
};

interface Props {
  onAnalyze: (input: AnalysisInput) => void;
  loading: boolean;
}

export default function BriefForm({ onAnalyze, loading }: Props) {
  const [form, setForm] = useState<AnalysisInput>({
    message: "",
    serviceType: "",
    deadline: "",
    budget: "",
    tone: "Friendly",
  });

  function set<K extends keyof AnalysisInput>(key: K, value: AnalysisInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function useSample() {
    setForm(SAMPLE);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.message.trim()) return;
    onAnalyze(form);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div style={cardStyle}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white font-semibold text-base">Client Brief</h3>
          <button
            type="button"
            onClick={useSample}
            style={{
              background: "rgba(99,102,241,0.15)",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "8px",
              color: "#a5b4fc",
              fontSize: "12px",
              padding: "6px 14px",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Use sample brief
          </button>
        </div>

        {/* Main textarea */}
        <div className="mb-5">
          <label style={labelStyle}>Client message *</label>
          <textarea
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Paste the client's message or project brief here..."
            rows={6}
            required
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: "1.6",
              minHeight: "130px",
            }}
          />
        </div>

        {/* Row of 3 inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label style={labelStyle}>Service type</label>
            <input
              value={form.serviceType}
              onChange={(e) => set("serviceType", e.target.value)}
              placeholder="e.g. Web design, Copywriting"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Deadline</label>
            <input
              value={form.deadline}
              onChange={(e) => set("deadline", e.target.value)}
              placeholder="e.g. End of week, ASAP"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Budget</label>
            <input
              value={form.budget}
              onChange={(e) => set("budget", e.target.value)}
              placeholder="e.g. €500, Not discussed"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Tone + submit */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label style={labelStyle}>Reply tone</label>
            <select
              value={form.tone}
              onChange={(e) => set("tone", e.target.value as AnalysisInput["tone"])}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              <option value="Friendly">Friendly</option>
              <option value="Professional">Professional</option>
              <option value="Direct">Direct</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !form.message.trim()}
            style={{
              background: loading
                ? "rgba(99,102,241,0.4)"
                : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              border: "none",
              borderRadius: "10px",
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              padding: "11px 28px",
              cursor: loading ? "not-allowed" : "pointer",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "opacity 0.2s",
              opacity: loading || !form.message.trim() ? 0.6 : 1,
              minWidth: "160px",
              justifyContent: "center",
            }}
          >
            {loading ? (
              <>
                <span style={{ display: "inline-block", width: 14, height: 14, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                Analyzing...
              </>
            ) : (
              "Analyze brief →"
            )}
          </button>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  );
}
