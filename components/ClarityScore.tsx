"use client";

interface Props {
  score: number;
}

function getColor(score: number): string {
  if (score >= 70) return "#4ade80";
  if (score >= 40) return "#f59e0b";
  return "#f87171";
}

function getLabel(score: number): string {
  if (score >= 70) return "Clear enough";
  if (score >= 40) return "Needs clarification";
  return "Very unclear";
}

export default function ClarityScore({ score }: Props) {
  const color = getColor(score);
  const radius = 42;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <svg width="120" height="120" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
        <text x="50" y="46" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">
          {score}
        </text>
        <text x="50" y="59" textAnchor="middle" fill="#8888aa" fontSize="9">
          / 100
        </text>
      </svg>
      <span
        className="text-xs font-medium mt-1 px-3 py-1 rounded-full"
        style={{ background: `${color}22`, color }}
      >
        {getLabel(score)}
      </span>
    </div>
  );
}
