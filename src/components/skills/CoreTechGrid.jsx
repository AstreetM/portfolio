import { useRef } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import useIsMobile from "../../hooks/useIsMobile";
import { coreTech } from "../../data/skills";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function CoreTechGrid() {
  const scrollRef = useRef(null);
  const isMobile = useIsMobile();

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -200 : 200;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Header row with arrows */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 24, height: "1px", backgroundColor: "primary.main" }} />
          <Typography variant="subtitle2" color="primary" sx={{ fontSize: "11px" }}>
            Stack technique
          </Typography>
        </Box>

        {/* Navigation arrows */}
        <Box sx={{ display: "flex", gap: 0.5 }}>
          <IconButton
            onClick={() => scroll("left")}
            size="small"
            sx={{
              width: 32,
              height: 32,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "8px",
              color: "text.secondary",
              "&:hover": {
                borderColor: accent,
                color: accent,
                backgroundColor: accentBg,
              },
            }}
          >
            <ChevronLeftIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <IconButton
            onClick={() => scroll("right")}
            size="small"
            sx={{
              width: 32,
              height: 32,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "8px",
              color: "text.secondary",
              "&:hover": {
                borderColor: accent,
                color: accent,
                backgroundColor: accentBg,
              },
            }}
          >
            <ChevronRightIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Carousel container */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: 1.5,
          overflowX: "auto",
          pb: 1,
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {coreTech.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            style={{
              minWidth: isMobile ? "140px" : "160px",
              scrollSnapAlign: "start",
              flex: "0 0 auto",
            }}
          >
            <Card
              variant="outlined"
              sx={{
                borderRadius: "12px",
                backgroundColor: "#fff",
                height: "100%",
                transition: "all 0.25s ease",
                borderLeft: "3px solid transparent",
                "&:hover": {
                  borderLeftColor: accent,
                  boxShadow: "0 4px 16px rgba(88,102,67,0.06)",
                  "& .tech-icon": {
                    backgroundColor: accent,
                    color: "#fff",
                    borderColor: accent,
                  },
                },
              }}
            >
              <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                {/* Category label */}
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.disabled",
                    fontSize: "9px",
                    fontFamily: "'JetBrains Mono', monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    display: "block",
                    mb: 1.5,
                  }}
                >
                  {tech.category}
                </Typography>

                {/* Tech name */}
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.92rem",
                    color: "text.primary",
                    mb: 1.5,
                  }}
                >
                  {tech.name}
                </Typography>

                {/* Strength badge */}
                <Chip
                  icon={<CheckCircleOutlineIcon sx={{ fontSize: 11, color: "inherit !important" }} />}
                  label={tech.strength}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: "10px",
                    fontFamily: "'JetBrains Mono', monospace",
                    backgroundColor: tech.strength === "principal" ? accentBg : "#F3F4F6",
                    color: tech.strength === "principal" ? accent : "text.disabled",
                    border: `1px solid ${tech.strength === "principal" ? accentBorder : "#E5E7EB"}`,
                    "& .MuiChip-icon": { ml: "4px", mr: "-2px" },
                  }}
                />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Box>
    </motion.div>
  );
}