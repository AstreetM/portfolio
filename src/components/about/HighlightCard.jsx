import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function HighlightCard({ item, index, isOpen, onToggle, variant = "compact" }) {
  const Icon = item.icon;
  const delay = index * 0.1;

  /* ══ Mobile accordion ══ */
  if (variant === "accordion") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.06, duration: 0.3 }}
      >
        <Accordion expanded={isOpen} onChange={onToggle}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ fontSize: 20, color: "text.disabled" }} />}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <IconBadge Icon={Icon} size={32} />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: "0.88rem" }}>{item.title}</Typography>
                <Typography variant="overline" sx={{ color: "primary.main", fontSize: "9px" }}>{item.keyword}</Typography>
              </Box>
            </Box>
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0 }}>
            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>{item.description}</Typography>
          </AccordionDetails>
        </Accordion>
      </motion.div>
    );
  }

  /* ══ Featured — tall left card ══ */
  if (variant === "featured") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        style={{ height: "100%" }}
      >
        <Card
          sx={{
            height: "100%",
            borderRadius: "16px",
            position: "relative",
            overflow: "hidden",
            borderLeft: `3px solid ${accent}`,
            backgroundColor: "#FAFAFA",
            transition: "all 0.35s ease",
            "&:hover": {
              backgroundColor: "#fff",
              boxShadow: "0 8px 30px rgba(88,102,67,0.08)",
              "& .featured-orb": { transform: "scale(1.2)", opacity: 0.07 },
            },
          }}
        >
          {/* Decorative orb */}
          <Box
            className="featured-orb"
            sx={{
              position: "absolute",
              bottom: "-20%",
              right: "-10%",
              width: 180,
              height: 180,
              borderRadius: "50%",
              backgroundColor: accent,
              opacity: 0.04,
              transition: "all 0.5s ease",
            }}
          />

          <CardContent
            sx={{
              p: { xs: 3, md: 4 },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Chip
              label={item.keyword}
              size="small"
              sx={{ alignSelf: "flex-start", mb: 3, fontSize: "10px", borderRadius: "6px" }}
            />

            <IconBadge Icon={Icon} size={44} variant="filled" />

            <Typography variant="h4" sx={{ fontSize: "1.15rem", mt: 2.5, mb: 1.5, color: "text.primary" }}>
              {item.title}
            </Typography>

            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8, fontSize: "0.88rem" }}>
              {item.description}
            </Typography>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  /* ══ Wide — horizontal bottom card ══ */
  if (variant === "wide") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.4 }}
      >
        <Card
          sx={{
            borderRadius: "16px",
            borderLeft: `3px solid ${accent}`,
            backgroundColor: "#FAFAFA",
            transition: "all 0.35s ease",
            "&:hover": {
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(88,102,67,0.06)",
            },
          }}
        >
          <CardContent
            sx={{
              p: 3,
              display: "flex",
              alignItems: "center",
              gap: 3,
              "&:last-child": { pb: 3 },
            }}
          >
            <IconBadge Icon={Icon} size={40} />

            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
                <Typography variant="h6" sx={{ fontSize: "0.95rem" }}>
                  {item.title}
                </Typography>
                <Chip label={item.keyword} size="small" sx={{ height: 20, fontSize: "9px", borderRadius: "5px" }} />
              </Box>
              <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6, fontSize: "0.83rem" }}>
                {item.description}
              </Typography>
            </Box>

            {item.cta && (
              <Button
                variant="text"
                color="primary"
                size="small"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 13 }} />}
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                sx={{
                  fontSize: "12px",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  "&:hover .MuiButton-endIcon": { transform: "translateX(3px)" },
                }}
              >
                Voir projets
              </Button>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  /* ══ Compact — stacked right cards ══ */
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          borderRadius: "16px",
          borderLeft: `3px solid transparent`,
          backgroundColor: "#FAFAFA",
          transition: "all 0.35s ease",
          "&:hover": {
            borderLeftColor: accent,
            backgroundColor: "#fff",
            boxShadow: "0 4px 20px rgba(88,102,67,0.06)",
            "& .compact-icon": {
              backgroundColor: accent,
              color: "#fff",
              borderColor: accent,
            },
          },
        }}
      >
        <CardContent
          sx={{
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            "&:last-child": { pb: 3 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2 }}>
            <IconBadge Icon={Icon} size={36} className="compact-icon" />
            <Chip label={item.keyword} size="small" sx={{ height: 20, fontSize: "9px", borderRadius: "5px" }} />
          </Box>

          <Typography variant="h6" sx={{ fontSize: "0.92rem", mb: 1 }}>
            {item.title}
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, fontSize: "0.82rem", flex: 1 }}>
            {item.description}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ── Reusable icon badge ── */
function IconBadge({ Icon, size = 36, variant = "outlined", className }) {
  const isFilled = variant === "filled";

  return (
    <Box
      className={className}
      sx={{
        width: size,
        height: size,
        borderRadius: size > 40 ? "12px" : "10px",
        backgroundColor: isFilled ? accent : accentBg,
        border: isFilled ? "none" : `1px solid ${accentBorder}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: isFilled ? "#fff" : accent,
        flexShrink: 0,
        transition: "all 0.3s ease",
      }}
    >
      <Icon size={size > 40 ? 20 : 16} />
    </Box>
  );
}