interface Props {
  level: "Low" | "Medium" | "High";
}

const config = {
  Low: {
    color: "#4ade80",
    bg: "rgba(74,222,128,0.12)",
    border: "rgba(74,222,128,0.3)",
    dot: "#4ade80",
    label: "Low risk",
  },
  Medium: {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.3)",
    dot: "#f59e0b",
    label: "Medium risk",
  },
  High: {
    color: "#f87171",
    bg: "rgba(248,113,113,0.12)",
    border: "rgba(248,113,113,0.3)",
    dot: "#f87171",
    label: "High risk",
  },
};

export default function RiskBadge({ level }: Props) {
  const c = config[level];
  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}
    >
      <span
        className="w-2 h-2 rounded-full"
        style={{ background: c.dot, boxShadow: `0 0 6px ${c.dot}` }}
      />
      {c.label}
    </div>
  );
}
