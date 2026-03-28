import { Link } from "react-router-dom";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px",
        backgroundColor: "#FAFAFA",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "400px" }}>
        {/* Terminal-style 404 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 16px",
            backgroundColor: "#0F1410",
            borderRadius: "8px",
            marginBottom: "24px",
          }}
        >
          <Terminal size={14} style={{ color: "#586643" }} />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              color: "#586643",
            }}
          >
            error 404
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 800,
            fontSize: "4rem",
            color: "rgba(88,102,67,0.12)",
            lineHeight: 1,
            marginBottom: "8px",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: "1.5rem",
            color: "#1A1A1A",
            marginBottom: "8px",
          }}
        >
          Page introuvable
        </h2>

        <p
          style={{
            fontSize: "0.95rem",
            color: "#6B7280",
            marginBottom: "32px",
            lineHeight: 1.6,
          }}
        >
          Cette page n'existe pas ou a été déplacée.
          Retournez à l'accueil pour explorer mon portfolio.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            backgroundColor: "#586643",
            color: "#fff",
            borderRadius: "10px",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: "13px",
            textDecoration: "none",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
            e.currentTarget.style.boxShadow = "0 4px 14px rgba(88,102,67,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <ArrowLeft size={16} />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
