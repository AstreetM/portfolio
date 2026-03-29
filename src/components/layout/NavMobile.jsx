import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { personal } from "../../data/personal";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function NavMobile({ open, onClose, navLinks, activeSection, isHome, onNavClick }) {
  return (
    <Drawer
      anchor="top"
      open={open}
      onClose={onClose}
      sx={{
        zIndex: 1099,
        "& .MuiDrawer-paper": {
          mt: "72px",
          mx: 2,
          borderRadius: "16px",
          backgroundColor: "#fff",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          border: "1px solid rgba(88,102,67,0.08)",
          maxHeight: "calc(100vh - 96px)",
          overflow: "auto",
        },
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(0,0,0,0.15)",
          backdropFilter: "blur(4px)",
        },
      }}
    >
      {/* Close button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1.5, pb: 0 }}>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            color: "text.secondary",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "8px",
            width: 32,
            height: 32,
            "&:hover": {
              color: "primary.main",
              borderColor: "primary.main",
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>

      {/* Links */}
      <Box sx={{ px: 2, py: 1 }}>
        {navLinks.map((link) => {
          const isActive = isHome && activeSection === link.href.replace("#", "");
          return (
            <Box
              key={link.href}
              component="button"
              onClick={() => onNavClick(link.href)}
              sx={{
                display: "block",
                width: "100%",
                textAlign: "left",
                py: 1.8,
                px: 1.5,
                fontSize: "15px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: isActive ? 600 : 400,
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: isActive ? accentBg : "transparent",
                color: isActive ? accent : "#374151",
                borderBottom: "1px solid #F3F4F6",
                "&:last-of-type": {
                  borderBottom: "none",
                },
                "&:hover": {
                  backgroundColor: isActive ? accentBg : "#FAFAFA",
                },
              }}
            >
              {link.label}
            </Box>
          );
        })}
      </Box>

      <Divider sx={{ mx: 2 }} />

      {/* CTAs */}
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          href={`mailto:${personal.email}`}
          sx={{
            borderRadius: "10px",
            py: 1.3,
            fontSize: "14px",
          }}
        >
          Me contacter
        </Button>

        <Button
          variant="outlined"
          fullWidth
          href={personal.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<FileDownloadOutlinedIcon />}
          sx={{
            borderRadius: "10px",
            py: 1.3,
            fontSize: "14px",
            borderColor: "divider",
            color: "text.primary",
            "&:hover": {
              borderColor: accent,
              color: accent,
              backgroundColor: accentBg,
            },
          }}
        >
          Télécharger CV
        </Button>
      </Box>
    </Drawer>
  );
}