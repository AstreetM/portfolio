export default function CategoryHeader({ icon: Icon, title, count, hint }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            backgroundColor: "#f4f6f0",
            border: "1px solid #cdd7bc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#586643",
          }}
        >
          <Icon size={18} />
        </div>
        <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.15rem", color: "#1A1A1A" }}>
          {title}
        </h3>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "#9CA3AF",
            padding: "2px 8px",
            borderRadius: "4px",
            backgroundColor: "#F3F4F6",
          }}
        >
          {count}
        </span>
      </div>
      {hint && (
        <span
          className="md:hidden"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#D1D5DB" }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}
