import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Divider from "@mui/material/Divider";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { personal } from "../../data/personal";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Parcours", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: GithubIcon, href: personal.github, label: "GitHub", isSvg: true },
  { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn", isSvg: true },
  { icon: EmailOutlinedIcon, href: `mailto:${personal.email}`, label: "Email", isSvg: false },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box component="footer" sx={{ backgroundColor: "#fff", borderTop: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg">
        {/* ── Main row ── */}
        <Box
          sx={{
            py: 5,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          {/* Left: logo + tagline */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "8px",
                backgroundColor: accent,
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
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: "13px", lineHeight: 1.2 }}>
                {personal.name}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "11px" }}>
                {personal.title}
              </Typography>
            </Box>
          </Box>

          {/* Center: nav links */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: 1, md: 0.5 },
            }}
          >
            {navLinks.map((link) => (
              <Box
                key={link.href}
                component="button"
                onClick={() => scrollTo(link.href)}
                sx={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 450,
                  color: "text.secondary",
                  transition: "all 0.2s",
                  "&:hover": {
                    color: accent,
                    backgroundColor: "rgba(88,102,67,0.04)",
                  },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Box>

          {/* Right: socials */}
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Tooltip key={social.label} title={social.label}>
                  <IconButton
                    component="a"
                    href={social.href}
                    target={social.label !== "Email" ? "_blank" : undefined}
                    rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    size="small"
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "8px",
                      border: "1px solid",
                      borderColor: "divider",
                      color: "text.disabled",
                      "&:hover": {
                        color: accent,
                        borderColor: accent,
                        backgroundColor: accentBg,
                      },
                    }}
                  >
                    {social.isSvg ? <Icon size={15} /> : <Icon sx={{ fontSize: 15 }} />}
                  </IconButton>
                </Tooltip>
              );
            })}
          </Box>
        </Box>

        <Divider />

        {/* ── Bottom bar ── */}
        <Box
          sx={{
            py: 2.5,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: "text.disabled", fontSize: "11px" }}
          >
            © {year} {personal.name}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "text.disabled",
              fontSize: "11px",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            React · MUI · Vite · Vercel
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}