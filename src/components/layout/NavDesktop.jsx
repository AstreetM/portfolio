import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { personal } from "../../data/personal";
import { accent, accentBg } from "../../theme/muiTheme";

export default function NavDesktop({ navLinks, activeSection, isHome, onNavClick }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
      {/* Nav links */}
      {navLinks.map((link) => {
        const isActive = isHome && activeSection === link.href.replace("#", "");
        return (
          <Box
            key={link.href}
            component="button"
            onClick={() => onNavClick(link.href)}
            sx={{
              px: 1.8,
              py: 0.8,
              fontSize: "13px",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: isActive ? 600 : 450,
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              transition: "all 0.25s ease",
              backgroundColor: isActive ? accent : "transparent",
              color: isActive ? "#fff" : "#6B7280",
              whiteSpace: "nowrap",
              "&:hover": {
                color: isActive ? "#fff" : accent,
                backgroundColor: isActive ? accent : "rgba(88,102,67,0.06)",
              },
            }}
          >
            {link.label}
          </Box>
        );
      })}

      {/* Separator */}
      <Box
        sx={{
          width: "1px",
          height: "20px",
          backgroundColor: "rgba(88,102,67,0.1)",
          mx: 0.8,
        }}
      />

      {/* CV button */}
      <Button
        variant="contained"
        color="primary"
        href={personal.cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 14 }} />}
        sx={{
          borderRadius: "999px",
          px: 2,
          py: 0.7,
          fontSize: "12px",
          minWidth: "auto",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
            transform: "none",
          },
        }}
      >
        CV
      </Button>
    </Box>
  );
}