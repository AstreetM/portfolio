import { Mail } from "lucide-react";
import { personal } from "../../data/personal";

export default function FooterCTA() {
  return (
    <div style={{ borderBottom: "1px solid #2D332D", padding: "48px 32px" }}>
      <div
        className="flex flex-col md:flex-row items-center justify-between gap-6"
        style={{ maxWidth: "1152px", margin: "0 auto" }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "1.5rem",
              marginBottom: "6px",
              color: "#fff",
            }}
          >
            Un projet data en tête ?
          </h3>
          <p style={{ fontSize: "0.95rem", color: "#9CA3AF" }}>
            Discutons de comment je peux contribuer à votre équipe.
          </p>
        </div>
        <a
          href={`mailto:${personal.email}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "14px 32px",
            backgroundColor: "#586643",
            color: "#fff",
            borderRadius: "10px",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            textDecoration: "none",
            transition: "all 0.3s",
            border: "none",
            whiteSpace: "nowrap",
          }}
          className="hover:opacity-90 hover:shadow-lg"
        >
          <Mail size={16} />
          Me contacter
        </a>
      </div>
    </div>
  );
}
