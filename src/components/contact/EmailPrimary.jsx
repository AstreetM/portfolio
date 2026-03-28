import { Mail, Send, Copy, Check } from "lucide-react";
import { personal } from "../../data/personal";

export default function EmailPrimary({ emailCopied, onCopy }) {
  return (
    <div
      style={{
        padding: "28px",
        borderRadius: "16px",
        backgroundColor: "#0F1410",
        marginBottom: "16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle gradient */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          backgroundColor: "rgba(88,102,67,0.08)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="flex items-center gap-3">
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#586643",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              flexShrink: 0,
            }}
          >
            <Mail size={20} />
          </div>
          <div>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: "#586643",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                lineHeight: 1,
              }}
            >
              Moyen de contact préféré
            </p>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "#fff",
                marginTop: "4px",
              }}
            >
              {personal.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${personal.email}`}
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
              border: "none",
            }}
            className="hover:opacity-90"
          >
            <Send size={14} />
            Envoyer un email
          </a>

          <button
            onClick={onCopy}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 20px",
              backgroundColor: "transparent",
              color: emailCopied ? "#586643" : "#9CA3AF",
              borderRadius: "10px",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 500,
              fontSize: "12px",
              border: `1px solid ${emailCopied ? "#586643" : "#2D332D"}`,
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              if (!emailCopied) {
                e.currentTarget.style.borderColor = "#586643";
                e.currentTarget.style.color = "#586643";
              }
            }}
            onMouseLeave={(e) => {
              if (!emailCopied) {
                e.currentTarget.style.borderColor = "#2D332D";
                e.currentTarget.style.color = "#9CA3AF";
              }
            }}
          >
            {emailCopied ? <Check size={14} /> : <Copy size={14} />}
            {emailCopied ? "Copié !" : "Copier l'adresse"}
          </button>
        </div>
      </div>
    </div>
  );
}
