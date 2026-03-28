import { FileDown } from "lucide-react";
import { personal } from "../../data/personal";

export default function NavDesktop({ navLinks, activeSection, isHome, scrolled, onNavClick }) {
  return (
    <>
      {/* Nav pill container */}
      <div
        className="hidden md:flex items-center"
        style={{
          backgroundColor: scrolled ? "rgba(244,246,240,0.6)" : "rgba(255,255,255,0.7)",
          borderRadius: "12px",
          padding: "4px",
          border: "1px solid rgba(88,102,67,0.08)",
        }}
      >
        {navLinks.map((link) => {
          const isActive = isHome && activeSection === link.href.replace("#", "");
          return (
            <button
              key={link.href}
              onClick={() => onNavClick(link.href)}
              style={{
                padding: "7px 14px",
                fontSize: "13px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: isActive ? 600 : 450,
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: isActive ? "#586643" : "transparent",
                color: isActive ? "#fff" : "#6B7280",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = "#586643";
                  e.currentTarget.style.backgroundColor = "rgba(88,102,67,0.06)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = "#6B7280";
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >
              {link.label}
            </button>
          );
        })}
      </div>

      {/* CTA button */}
      <div className="hidden md:flex items-center gap-2">
        <a
          href={personal.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 18px",
            backgroundColor: "#586643",
            color: "#fff",
            borderRadius: "8px",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: "13px",
            textDecoration: "none",
            transition: "all 0.3s",
            border: "none",
          }}
          className="hover:opacity-90 hover:shadow-md"
        >
          <FileDown size={14} />
          CV
        </a>
      </div>
    </>
  );
}
