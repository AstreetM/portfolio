import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useIsMobile from "../../hooks/useIsMobile";
import NavLogo from "./NavLogo";
import NavDesktop from "./NavDesktop";
import NavMobile from "./NavMobile";

const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Parcours", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!isHome) return;
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ── Floating navbar container ── */}
      <nav
        style={{
          position: "fixed",
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1100,
          width: isMobile ? "calc(100% - 32px)" : "auto",
          maxWidth: "880px",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            padding: isMobile ? "8px 12px" : "6px 6px 6px 16px",
            borderRadius: "999px",
            backgroundColor: scrolled
              ? "rgba(255,255,255,0.92)"
              : "rgba(255,255,255,0.75)",
            backdropFilter: "blur(24px) saturate(200%)",
            WebkitBackdropFilter: "blur(24px) saturate(200%)",
            border: "1px solid rgba(88,102,67,0.1)",
            boxShadow: scrolled
              ? "0 2px 16px rgba(0,0,0,0.08), 0 0 0 1px rgba(88,102,67,0.04)"
              : "0 1px 8px rgba(0,0,0,0.04)",
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <NavLogo onClick={() => handleNavClick("#hero")} />

          {!isMobile && (
            <NavDesktop
              navLinks={navLinks}
              activeSection={activeSection}
              isHome={isHome}
              onNavClick={handleNavClick}
            />
          )}

          {isMobile && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid rgba(88,102,67,0.12)",
                backgroundColor: mobileOpen ? "#f4f6f0" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: mobileOpen ? "#586643" : "#6B7280",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="8" x2="20" y2="8" />
                    <line x1="4" y1="16" x2="20" y2="16" />
                  </>
                )}
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      {isMobile && (
        <NavMobile
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          navLinks={navLinks}
          activeSection={activeSection}
          isHome={isHome}
          onNavClick={handleNavClick}
        />
      )}
    </>
  );
}