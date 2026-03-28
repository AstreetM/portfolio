import { useState } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import useIsMobile from "../../hooks/useIsMobile";
import { coreTech } from "../../data/skills";
import { accent, dark, darkCard, darkBorder } from "../../theme/muiTheme";

const categories = ["Tous", ...new Set(coreTech.map((t) => t.category))];

export default function CoreTechGrid() {
  const [activeTab, setActiveTab] = useState(0);
  const isMobile = useIsMobile();

  const filtered =
    activeTab === 0
      ? coreTech
      : coreTech.filter((t) => t.category === categories[activeTab]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Section label */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
        <Box sx={{ width: 24, height: "1px", backgroundColor: "primary.main" }} />
        <Typography variant="subtitle2" color="primary" sx={{ fontSize: "11px" }}>
          Vue d'ensemble
        </Typography>
      </Box>

      {/* Dark container */}
      <Paper
        elevation={0}
        sx={{
          backgroundColor: dark,
          borderRadius: "16px",
          overflow: "hidden",
          border: `1px solid ${darkBorder}`,
        }}
      >
        {/* Category tabs */}
        <Box sx={{ borderBottom: `1px solid ${darkBorder}`, px: 2, pt: 0.5 }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 36,
              "& .MuiTabs-indicator": {
                backgroundColor: accent,
                height: "2px",
              },
              "& .MuiTabs-scrollButtons": {
                color: "#6B7280",
              },
              "& .MuiTab-root": {
                color: "#6B7280",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                fontWeight: 500,
                textTransform: "none",
                minHeight: 36,
                px: 1.5,
                py: 0.5,
                transition: "color 0.2s",
                "&.Mui-selected": {
                  color: accent,
                  fontWeight: 600,
                },
                "&:hover": {
                  color: "#fff",
                },
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat} label={cat} disableRipple />
            ))}
          </Tabs>
        </Box>

        {/* Tech grid */}
        <Box sx={{ p: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              display: isMobile ? "flex" : "grid",
              gridTemplateColumns: `repeat(${Math.min(filtered.length, 5)}, 1fr)`,
              gap: 1.5,
              overflowX: isMobile ? "auto" : "visible",
              pb: isMobile ? 1 : 0,
              scrollSnapType: isMobile ? "x mandatory" : "none",
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
            }}
          >
            {filtered.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                style={{
                  minWidth: isMobile ? "130px" : "auto",
                  scrollSnapAlign: "start",
                  flex: isMobile ? "0 0 auto" : "1",
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: "10px",
                    border: `1px solid ${darkBorder}`,
                    backgroundColor: darkCard,
                    textAlign: "center",
                    transition: "all 0.25s ease",
                    cursor: "default",
                    height: "100%",
                    "&:hover": {
                      borderColor: accent,
                      transform: "translateY(-2px)",
                      boxShadow: `0 4px 12px rgba(88,102,67,0.15)`,
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: "13px",
                      color: "#fff",
                      mb: 0.5,
                    }}
                  >
                    {tech.name}
                  </Typography>

                  <Typography
                    variant="overline"
                    sx={{
                      color: "#6B7280",
                      fontSize: "10px",
                      display: "block",
                      mb: 0.8,
                      lineHeight: 1.2,
                    }}
                  >
                    {tech.category}
                  </Typography>

                  <Chip
                    icon={
                      <CheckCircleOutlineIcon
                        sx={{ fontSize: 12, color: "inherit !important" }}
                      />
                    }
                    label={tech.strength}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: "10px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 500,
                      backgroundColor:
                        tech.strength === "principal"
                          ? "rgba(88,102,67,0.2)"
                          : "rgba(107,114,128,0.15)",
                      color:
                        tech.strength === "principal" ? accent : "#9CA3AF",
                      border: "none",
                      "& .MuiChip-icon": {
                        ml: "4px",
                        mr: "-2px",
                      },
                    }}
                  />
                </Paper>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Paper>
    </motion.div>
  );
}