import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import useIsMobile from "../../hooks/useIsMobile";

export default function NavLogo({ onClick }) {
  const isMobile = useIsMobile();

  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        background: "none",
        border: "none",
        cursor: "pointer",
        p: 0,
        textDecoration: "none",
        "&:hover .nav-logo-icon": {
          transform: "scale(1.08)",
        },
      }}
    >
      {/* Icon */}
      <Box
        className="nav-logo-icon"
        sx={{
          width: 30,
          height: 30,
          borderRadius: "8px",
          backgroundColor: "primary.main",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 700,
          fontSize: "11px",
          transition: "transform 0.2s",
          flexShrink: 0,
        }}
      >
        AM
      </Box>

      {/* Text — hidden on mobile */}
      {!isMobile && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography
            sx={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              color: "text.primary",
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            Astrit Mustafa
          </Typography>
        </Box>
      )}
    </Box>
  );
}