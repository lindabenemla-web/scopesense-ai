export default function Header() {
  return (
    <header className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            S
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">ScopeSense AI</h1>
            <p className="text-xs" style={{ color: "#8888aa" }}>Client Brief Analyzer for Freelancers</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="text-xs px-3 py-1.5 rounded-full font-medium border"
            style={{
              background: "rgba(99,102,241,0.15)",
              borderColor: "rgba(99,102,241,0.4)",
              color: "#a5b4fc",
            }}
          >
            AI Brief Analyzer
          </span>
          <span
            className="text-xs px-3 py-1.5 rounded-full font-medium border"
            style={{
              background: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.1)",
              color: "#8888aa",
            }}
          >
            Proof of concept
          </span>
        </div>
      </div>

      <div className="mt-10 mb-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
          Turn messy client messages
          <br />
          <span style={{ background: "linear-gradient(90deg, #6366f1, #a78bfa, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            into clear action plans.
          </span>
        </h2>
        <p className="mt-3 text-base max-w-xl" style={{ color: "#8888aa" }}>
          Paste a client brief and get an instant breakdown — what they want, what&apos;s missing, red flags, a reply draft, and a project plan.
        </p>
      </div>
    </header>
  );
}
