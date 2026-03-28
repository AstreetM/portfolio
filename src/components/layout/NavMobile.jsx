import { X, FileDown, Terminal } from "lucide-react";
import Drawer from "@mui/material/Drawer";
import { personal } from "../../data/personal";

export default function NavMobile({ open, onClose, navLinks, activeSection, isHome, onNavClick }) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: "min(320px, 85vw)",
          bgcolor: "#fff",
          boxShadow: "-8px 0 30px rgba(0,0,0,0.1)",
        },
        "& .MuiBackdrop-root": {
          bgcolor: "rgba(0,0,0,0.3)",
          backdropFilter: "blur(4px)",
        },
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              backgroundColor: "#586643",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "12px",
            }}
          >
            AM
          </div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "14px", color: "#1A1A1A" }}>
            Menu
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            padding: "6px",
            color: "#6B7280",
            background: "none",
            border: "none",
            cursor: "pointer",
            borderRadius: "6px",
          }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Links */}
      <div style={{ padding: "16px", flex: 1, overflowY: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {navLinks.map((link, i) => {
            const isActive = isHome && activeSection === link.href.replace("#", "");
            return (
              <button
                key={link.href}
                onClick={() => onNavClick(link.href)}
                style={{
                  textAlign: "left",
                  padding: "12px 16px",
                  fontSize: "15px",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: isActive ? 600 : 400,
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  backgroundColor: isActive ? "#f4f6f0" : "transparent",
                  color: isActive ? "#586643" : "#374151",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    color: "#9CA3AF",
                    minWidth: "20px",
                  }}
                >
                  0{i + 1}
                </span>
                {link.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: "16px 24px", borderTop: "1px solid #E5E7EB" }}>
        <a
          href={personal.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "12px",
            backgroundColor: "#586643",
            color: "#fff",
            borderRadius: "10px",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            textDecoration: "none",
            width: "100%",
          }}
        >
          <FileDown size={16} />
          Télécharger CV
        </a>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            marginTop: "16px",
            color: "#9CA3AF",
            fontSize: "11px",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <Terminal size={12} />
          {personal.name.toLowerCase().replace(" ", "_")}
        </div>
      </div>
    </Drawer>
  );
}
