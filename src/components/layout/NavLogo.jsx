export default function NavLogo({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
      }}
      className="group"
    >
      <div
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "8px",
          backgroundColor: "#586643",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 700,
          fontSize: "13px",
          transition: "transform 0.2s",
        }}
        className="group-hover:scale-110"
      >
        AM
      </div>
      <div className="hidden sm:flex flex-col items-start" style={{ lineHeight: 1.2 }}>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "14px", color: "#1A1A1A" }}>
          Astrit Mustafa
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#586643", letterSpacing: "0.05em" }}>
          data engineer
        </span>
      </div>
    </button>
  );
}
