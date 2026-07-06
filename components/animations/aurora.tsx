export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`aurora-bg ${className}`} aria-hidden="true">
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "-5%",
          width: "45vw",
          height: "45vw",
          background: "var(--gold)",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "10%",
          right: "-10%",
          width: "38vw",
          height: "38vw",
          background: "#2a5ba8",
          opacity: 0.35,
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: "-15%",
          left: "20%",
          width: "35vw",
          height: "35vw",
          background: "#f6b73c",
          opacity: 0.18,
        }}
      />
    </div>
  );
}
