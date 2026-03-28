import { Mail, Terminal, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { personal } from "../../data/personal";

const footerLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Projets", href: "#projects" },
  { label: "Compétences", href: "#skills" },
  { label: "Parcours", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: GithubIcon, href: personal.github, label: "GitHub", handle: "AstreetM" },
  { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn", handle: "astrit-mustafa" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email", handle: personal.email },
];

export default function FooterContent() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "48px 32px" }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {/* Col 1: Identity */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                backgroundColor: "#586643",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              AM
            </div>
            <div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "15px", color: "#fff", lineHeight: 1.2 }}>
                {personal.name}
              </p>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#586643" }}>
                {personal.title}
              </p>
            </div>
          </div>
          <p style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "300px" }}>
            Spécialiste data avec un background E-Business. Pipelines ETL, Data Warehousing et dashboards orientés décision.
          </p>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "16px",
              padding: "6px 12px",
              backgroundColor: "#1A1F1A",
              borderRadius: "6px",
              border: "1px solid #2D332D",
            }}
          >
            <Terminal size={12} style={{ color: "#586643" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#9CA3AF" }}>
              📍 {personal.location}
            </span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "#586643",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "16px",
            }}
          >
            Navigation
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {footerLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  padding: "6px 0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "#9CA3AF",
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#9CA3AF"; }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Col 3: Socials */}
        <div>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "#586643",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "16px",
            }}
          >
            Retrouvez-moi
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label !== "Email" ? "_blank" : undefined}
                  rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "1px solid #2D332D",
                    backgroundColor: "#1A1F1A",
                    textDecoration: "none",
                    transition: "all 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#586643";
                    e.currentTarget.style.backgroundColor = "#1f261f";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#2D332D";
                    e.currentTarget.style.backgroundColor = "#1A1F1A";
                  }}
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(88,102,67,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#586643",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "13px", color: "#fff", lineHeight: 1.2 }}>
                      {social.label}
                    </p>
                    <p
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "11px",
                        color: "#6B7280",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight size={14} style={{ color: "#6B7280", flexShrink: 0 }} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
