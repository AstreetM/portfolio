import { MapPin } from "lucide-react";

export default function CardDetail({ item, showLocation = true }) {
  return (
    <>
      {showLocation && (
        <div className="flex flex-wrap gap-3 md:hidden" style={{ marginBottom: "10px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "#9CA3AF",
            }}
          >
            <MapPin size={11} /> {item.location}
          </span>
        </div>
      )}

      {/* Desktop meta */}
      <div className="hidden md:flex flex-wrap gap-4" style={{ marginBottom: "10px" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "#9CA3AF",
          }}
        >
          <MapPin size={11} /> {item.location}
        </span>
      </div>

      <p style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "14px" }}>
        {item.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "3px 10px",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 500,
              borderRadius: "5px",
              border: "1px solid #E5E7EB",
              color: "#6B7280",
              backgroundColor: "#fff",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}
