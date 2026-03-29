import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import useIsMobile from "../../hooks/useIsMobile";
import { pipelineStages } from "../../data/skills";
import { Database, BarChart3, Server, Settings, Workflow } from "lucide-react";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

const iconMap = { Database, Workflow, Server, Settings, BarChart3 };

export default function PipelineFlow() {
  const [selected, setSelected] = useState(0);
  const isMobile = useIsMobile();
  const activeStage = pipelineStages[selected];
  const ActiveIcon = iconMap[activeStage.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 6 }}>
        {/* ── Stage selector cards ── */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            mb: 2.5,
            overflowX: "auto",
            pb: 1,
            scrollSnapType: "x mandatory",
            "&::-webkit-scrollbar": { display: "none" },
            scrollbarWidth: "none",
          }}
        >
          {pipelineStages.map((stage, i) => {
            const Icon = iconMap[stage.icon];
            const isActive = selected === i;
            return (
              <Card
                key={stage.stage}
                sx={{
                  minWidth: isMobile ? "140px" : "auto",
                  flex: isMobile ? "0 0 auto" : 1,
                  scrollSnapAlign: "start",
                  borderRadius: "12px",
                  border: "1px solid",
                  borderColor: isActive ? accent : "divider",
                  backgroundColor: isActive ? accentBg : "#fff",
                  transition: "all 0.25s ease",
                  boxShadow: isActive ? `0 2px 8px rgba(88,102,67,0.1)` : "none",
                }}
              >
                <CardActionArea
                  onClick={() => setSelected(i)}
                  sx={{
                    height: "100%",
                    p: 0,
                  }}
                >
                  <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    {/* Step number + icon row */}
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                      <Typography
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "10px",
                          color: isActive ? accent : "text.disabled",
                          fontWeight: 600,
                        }}
                      >
                        0{i + 1}
                      </Typography>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "7px",
                          backgroundColor: isActive ? accent : "#F3F4F6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isActive ? "#fff" : "text.disabled",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <Icon size={13} />
                      </Box>
                    </Box>

                    {/* Stage name */}
                    <Typography
                      sx={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: isActive ? 600 : 500,
                        fontSize: "0.85rem",
                        color: isActive ? "text.primary" : "text.secondary",
                        lineHeight: 1.3,
                      }}
                    >
                      {stage.stage}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            );
          })}
        </Box>

        {/* ── Detail panel ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Card
              variant="outlined"
              sx={{
                borderRadius: "16px",
                borderColor: accentBorder,
                backgroundColor: "#fff",
                overflow: "hidden",
              }}
            >
              {/* Accent top bar */}
              <Box sx={{ height: 3, backgroundColor: accent }} />

              <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                {/* Header */}
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "10px",
                      backgroundColor: accentBg,
                      border: `1px solid ${accentBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: accent,
                      flexShrink: 0,
                    }}
                  >
                    <ActiveIcon size={18} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontSize: "1.05rem", mb: 0.3 }}>
                      {activeStage.stage}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem" }}>
                      {activeStage.label}
                    </Typography>
                  </Box>
                </Box>

                {/* Description */}
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2.5, maxWidth: "600px" }}
                >
                  {activeStage.description}
                </Typography>

                {/* Tools */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {activeStage.tools.map((tool) => (
                    <Chip
                      key={tool}
                      label={tool}
                      size="small"
                      variant="outlined"
                      sx={{
                        fontSize: "11px",
                        height: 28,
                        backgroundColor: "#fff",
                        transition: "all 0.2s",
                        "&:hover": {
                          borderColor: accent,
                          color: accent,
                          backgroundColor: accentBg,
                        },
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </Box>
    </motion.div>
  );
}