import { ArrowUpRight } from "lucide-react";

export default function ChannelCard({ channel }) {
  const Icon = channel.icon;

  return (
    <a
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "20px",
        borderRadius: "14px",
        border: "1px solid #E5E7EB",
        backgroundColor: "#fff",
        textDecoration: "none",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(88,102,67,0.25)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(88,102,67,0.06)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#E5E7EB";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div className="flex items-center justify-between">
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
          <Icon size={16} />
        </div>
        {channel.external && <ArrowUpRight size={14} style={{ color: "#D1D5DB" }} />}
      </div>
      <div>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            color: "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "4px",
          }}
        >
          {channel.label}
        </p>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "13px", color: "#1A1A1A" }}>
          {channel.value}
        </p>
      </div>
    </a>
  );
}
