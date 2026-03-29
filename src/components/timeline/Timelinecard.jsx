import { useState } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function TimelineCard({ item, index }) {
  const [expanded, setExpanded] = useState(item.current || false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
    >
      <Card
        variant="outlined"
        sx={{
          borderRadius: "14px",
          borderLeft: `3px solid ${item.current ? accent : "transparent"}`,
          backgroundColor: expanded ? "#fff" : "#FAFAFA",
          transition: "all 0.3s ease",
          "&:hover": {
            borderLeftColor: accent,
            backgroundColor: "#fff",
            boxShadow: "0 2px 12px rgba(88,102,67,0.05)",
          },
        }}
      >
        <CardActionArea
          onClick={() => setExpanded(!expanded)}
          disableRipple
          sx={{ alignItems: "flex-start", p: 0 }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 3 }, width: "100%", "&:last-child": { pb: expanded ? 1 : 2.5 } }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                {/* Current badge */}
                {item.current && (
                  <Chip
                    label="En cours"
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: "10px",
                      fontWeight: 600,
                      backgroundColor: accentBg,
                      color: accent,
                      border: `1px solid ${accentBorder}`,
                      borderRadius: "5px",
                      mb: 1,
                    }}
                  />
                )}

                {/* Title */}
                <Typography
                  variant="h6"
                  sx={{ fontSize: { xs: "0.88rem", md: "0.95rem" }, lineHeight: 1.4, mb: 0.8 }}
                >
                  {item.title}
                </Typography>

                {/* Meta */}
                <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: { xs: 0.5, md: 1.5 }, rowGap: 0.5 }}>
                  <Typography sx={{ fontSize: "0.8rem", fontWeight: 500, color: "primary.main" }}>
                    {item.institution}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                    <CalendarTodayOutlinedIcon sx={{ fontSize: 11, color: "text.disabled" }} />
                    <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "11px" }}>
                      {item.period}
                    </Typography>
                  </Box>
                  {item.location && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.4 }}>
                      <PlaceOutlinedIcon sx={{ fontSize: 11, color: "text.disabled" }} />
                      <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "11px" }}>
                        {item.location}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>

              {/* Chevron */}
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "7px",
                  border: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "text.disabled",
                  flexShrink: 0,
                  mt: 0.5,
                  transition: "all 0.25s ease",
                  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                <ExpandMoreIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>
          </CardContent>
        </CardActionArea>

        {/* Collapsible content */}
        <Collapse in={expanded}>
          <Box sx={{ px: { xs: 2.5, md: 3 }, pb: 2.5 }}>
            <Box sx={{ height: "1px", backgroundColor: "divider", mb: 2 }} />

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                lineHeight: 1.75,
                fontSize: "0.83rem",
                mb: 2,
                maxWidth: "640px",
              }}
            >
              {item.description}
            </Typography>

            {/* Tags + link row */}
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
              {item.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: "11px",
                    height: 26,
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: accent,
                      color: accent,
                      backgroundColor: accentBg,
                    },
                  }}
                />
              ))}

              {/* External link */}
              {item.link && (
                <Button
                  variant="text"
                  color="primary"
                  size="small"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<OpenInNewIcon sx={{ fontSize: 12 }} />}
                  onClick={(e) => e.stopPropagation()}
                  sx={{
                    fontSize: "11px",
                    ml: "auto",
                    "&:hover .MuiButton-endIcon": {
                      transform: "translate(2px, -2px)",
                    },
                  }}
                >
                  Voir le certificat
                </Button>
              )}
            </Box>
          </Box>
        </Collapse>
      </Card>
    </motion.div>
  );
}