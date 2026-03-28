import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { personal } from "../../data/personal";
import { accentBg, accentBorder, accent } from "../../theme/muiTheme";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

export default function HeroContent({ centered = false }) {
  const align = centered ? "center" : "left";

  return (
    <Box sx={{ textAlign: align, mb: 1 }}>
      {/* Status badge */}
      <motion.div {...fadeUp(0)}>
        <Chip
          label={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: accent,
                  animation: "pulse 2s infinite",
                  "@keyframes pulse": {
                    "0%, 100%": { opacity: 1 },
                    "50%": { opacity: 0.4 },
                  },
                }}
              />
              <span>Disponible pour opportunités</span>
            </Box>
          }
          sx={{
            backgroundColor: accentBg,
            border: `1px solid ${accentBorder}`,
            color: accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            fontWeight: 500,
            height: "auto",
            py: 0.5,
            px: 0.5,
            mb: 3,
            "& .MuiChip-label": {
              px: 1,
            },
          }}
        />
      </motion.div>

      {/* Name */}
      <motion.div {...fadeUp(0.1)}>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "2.5rem", sm: "3rem", md: "3.5rem", lg: "3.75rem" },
            color: "text.primary",
            mb: 1.5,
          }}
        >
          {personal.name}
        </Typography>
      </motion.div>

      {/* Title */}
      <motion.div {...fadeUp(0.2)}>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: { xs: "1.15rem", md: "1.35rem", lg: "1.5rem" },
            color: "primary.main",
            mb: 2.5,
          }}
        >
          {personal.title}
        </Typography>
      </motion.div>

      {/* Tagline */}
      <motion.div {...fadeUp(0.3)}>
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "0.95rem", md: "1.05rem" },
            color: "text.secondary",
            maxWidth: centered ? "480px" : "480px",
            mx: centered ? "auto" : 0,
            lineHeight: 1.75,
            mb: 4,
          }}
        >
          {personal.tagline}
        </Typography>
      </motion.div>

      {/* Terminal snippet — desktop only */}
      {!centered && (
        <motion.div {...fadeUp(0.35)}>
          <Box
            sx={{
              display: { xs: "none", md: "inline-flex" },
              alignItems: "center",
              gap: 1.5,
              px: 2,
              py: 1,
              borderRadius: "8px",
              backgroundColor: "#0F1410",
              border: "1px solid #2D332D",
              mb: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 0.5,
              }}
            >
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#ef4444" }} />
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#f59e0b" }} />
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#22c55e" }} />
            </Box>
            <Typography
              sx={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                color: "#9CA3AF",
              }}
            >
              <Box component="span" sx={{ color: accent }}>$</Box>
              {" "}python main.py
              <Box component="span" sx={{ color: "#6B7280" }}>{" "}→ ETL completed ✓</Box>
            </Typography>
          </Box>
        </motion.div>
      )}
    </Box>
  );
}