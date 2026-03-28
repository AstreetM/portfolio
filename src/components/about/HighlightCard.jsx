import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function HighlightCard({ item, index, isOpen, onToggle, isMobile }) {
  const Icon = item.icon;
  const isRight = index % 2 === 1;
  const isBottom = index >= 2;

  /* ══ Mobile: MUI Accordion ══ */
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08, duration: 0.4 }}
      >
        <Accordion
          expanded={isOpen}
          onChange={onToggle}
          sx={{
            backgroundColor: isOpen ? "#fff" : "#FAFAFA",
            "&.Mui-expanded": {
              backgroundColor: "#fff",
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "text.disabled", fontSize: 20 }} />}
            sx={{ px: 2.5, py: 0.5 }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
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
              <Box>
                <Typography variant="h6" sx={{ fontSize: "0.9rem" }}>
                  {item.title}
                </Typography>
                <Typography variant="overline" sx={{ color: "primary.main", fontSize: "10px", lineHeight: 1.2 }}>
                  {item.keyword}
                </Typography>
              </Box>
            </Box>
          </AccordionSummary>

          <AccordionDetails sx={{ px: 2.5, pt: 0 }}>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              {item.description}
            </Typography>
          </AccordionDetails>
        </Accordion>
      </motion.div>
    );
  }

  /* ══ Desktop: grid quadrant ══ */
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Box
        sx={{
          p: 4,
          borderRight: isRight ? "none" : "1px solid",
          borderBottom: isBottom ? "none" : "1px solid",
          borderColor: "divider",
          position: "relative",
          backgroundColor: "#fff",
          transition: "background-color 0.3s",
          cursor: "default",
          height: "100%",
          "&:hover": {
            backgroundColor: "#FAFAFA",
          },
        }}
      >
        {/* Ghost number */}
        <Typography
          sx={{
            position: "absolute",
            top: 16,
            right: 20,
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 800,
            fontSize: "52px",
            color: "rgba(88,102,67,0.04)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          0{index + 1}
        </Typography>

        {/* Keyword chip */}
        <Chip
          label={item.keyword}
          size="small"
          sx={{
            mb: 1.5,
            height: "auto",
            py: 0.3,
            borderRadius: "20px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "10px",
          }}
        />

        {/* Icon + title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: "10px",
              backgroundColor: accentBg,
              border: `1px solid ${accentBorder}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: accent,
            }}
          >
            <Icon size={18} />
          </Box>
          <Typography variant="h4" sx={{ fontSize: "1.05rem" }}>
            {item.title}
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            lineHeight: 1.7,
            maxWidth: "340px",
          }}
        >
          {item.description}
        </Typography>
      </Box>
    </motion.div>
  );
}