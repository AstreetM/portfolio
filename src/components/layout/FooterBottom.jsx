import { personal } from "../../data/personal";

export default function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div style={{ borderTop: "1px solid #2D332D", padding: "20px 32px" }}>
      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ maxWidth: "1152px", margin: "0 auto" }}
      >
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#6B7280" }}>
          © {year} {personal.name}
        </p>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "#4B5563",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span style={{ color: "#586643" }}>▲</span>
          React · Tailwind · MUI · Vite · Vercel
        </p>
      </div>
    </div>
  );
}
