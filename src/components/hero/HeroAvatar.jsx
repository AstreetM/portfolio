import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { personal } from "../../data/personal";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function HeroAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Box sx={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
        {/* Glow */}
        <Box
          sx={{
            position: "absolute",
            inset: "-15%",
            borderRadius: "50%",
            backgroundColor: "rgba(88,102,67,0.12)",
            filter: "blur(40px)",
            zIndex: 0,
          }}
        />

        {/* Avatar */}
        <Avatar
          src={personal.avatarUrl}
          alt={`${personal.name} — ${personal.title}`}
          sx={{
            width: { xs: 220, sm: 260, md: 280 },
            height: { xs: 220, sm: 260, md: 280 },
            border: "4px solid #fff",
            boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
            zIndex: 1,
            "& img": {
              objectPosition: "top center",
            },
          }}
          imgProps={{ loading: "eager" }}
        />

        {/* Location badge */}
        <Chip
          icon={<LocationOnOutlinedIcon sx={{ fontSize: 14, color: accent }} />}
          label={personal.location}
          size="small"
          sx={{
            position: "absolute",
            bottom: -8,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            backgroundColor: "#fff",
            border: `1px solid ${accentBorder}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            fontWeight: 500,
            color: accent,
            height: "auto",
            py: 0.5,
            "& .MuiChip-icon": {
              marginLeft: "8px",
            },
          }}
        />
      </Box>
    </motion.div>
  );
}