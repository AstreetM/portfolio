import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Paper from "@mui/material/Paper";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PipelineDetail from "./PipelineDetail";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function PipelineStage({ stage, index, isOpen, onToggle, isMobile, isLast }) {
  const Icon = stage.iconComponent;

  /* ══ Mobile: MUI Accordion ══ */
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: index * 0.08, duration: 0.4 }}
      >
        <Accordion
          expanded={isOpen}
          onChange={onToggle}
          sx={{
            backgroundColor: isOpen ? "#fff" : "#FAFAFA",
            "&.Mui-expanded": { backgroundColor: "#fff" },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "text.disabled", fontSize: 20 }} />}
            sx={{ px: 2.5, py: 0.5 }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              {/* Step number */}
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "10px",
                  backgroundColor: accent,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "13px",
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </Box>

              <Box>
                <Typography variant="h6" sx={{ fontSize: "0.95rem" }}>
                  {stage.stage}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.disabled", fontSize: "0.78rem", mt: 0.2 }}>
                  {stage.label}
                </Typography>
              </Box>
            </Box>
          </AccordionSummary>

          <AccordionDetails sx={{ px: 2.5, pt: 0 }}>
            <PipelineDetail stage={stage} />
          </AccordionDetails>
        </Accordion>
      </motion.div>
    );
  }

  /* ══ Desktop: full display with connector ══ */
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Paper
        variant="outlined"
        sx={{
          borderRadius: "14px",
          overflow: "hidden",
          backgroundColor: "#FAFAFA",
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "#fff",
            borderColor: "rgba(88,102,67,0.25)",
            boxShadow: "0 4px 20px rgba(88,102,67,0.06)",
          },
        }}
      >
        {/* Header row */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2.5,
            py: 2,
          }}
        >
          {/* Step number */}
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: "10px",
              backgroundColor: accent,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
              flexShrink: 0,
            }}
          >
            {index + 1}
          </Box>

          {/* Stage name + label */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ fontSize: "0.95rem" }}>
              {stage.stage}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.disabled", fontSize: "0.78rem", mt: 0.2 }}>
              {stage.label}
            </Typography>
          </Box>

          {/* Icon badge */}
          {Icon && (
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "8px",
                backgroundColor: accentBg,
                border: `1px solid ${accentBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: accent,
                flexShrink: 0,
              }}
            >
              <Icon size={16} />
            </Box>
          )}
        </Box>

        {/* Detail — always visible on desktop */}
        <Box sx={{ px: 2.5, pb: 2.5, pl: 9 }}>
          <PipelineDetail stage={stage} />
        </Box>
      </Paper>

      {/* Vertical connector between stages */}
      {!isLast && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            py: 0.5,
            ml: "38px",
          }}
        >
          <Box
            sx={{
              width: "2px",
              height: "10px",
              backgroundColor: accentBorder,
              borderRadius: "1px",
            }}
          />
        </Box>
      )}
    </motion.div>
  );
}