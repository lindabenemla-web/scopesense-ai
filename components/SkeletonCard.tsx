export default function SkeletonCard() {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "16px",
        padding: "24px",
      }}
    >
      <div className="shimmer rounded-md mb-4" style={{ height: 14, width: "60%" }} />
      <div className="space-y-2">
        <div className="shimmer rounded-md" style={{ height: 11, width: "90%" }} />
        <div className="shimmer rounded-md" style={{ height: 11, width: "75%" }} />
        <div className="shimmer rounded-md" style={{ height: 11, width: "82%" }} />
        <div className="shimmer rounded-md" style={{ height: 11, width: "65%" }} />
      </div>
    </div>
  );
}
