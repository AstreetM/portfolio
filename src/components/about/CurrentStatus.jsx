import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { accent } from "../../theme/muiTheme";

export default function CurrentStatus() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <Paper
        variant="outlined"
        sx={{
          mt: 5,
          p: { xs: 2.5, md: 3 },
          borderRadius: "14px",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Status indicator */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: accent,
              animation: "pulse 2s infinite",
              "@keyframes pulse": {
                "0%, 100%": { opacity: 1, transform: "scale(1)" },
                "50%": { opacity: 0.5, transform: "scale(0.85)" },
              },
            }}
          />
          <Typography
            variant="subtitle1"
            sx={{
              fontSize: { xs: "0.82rem", md: "0.95rem" },
              color: "text.primary",
            }}
          >
            Actuellement en formation BI —{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              Technifutur & Cefora
            </Box>
          </Typography>
        </Box>

        {/* CTA */}
        <Button
          variant="text"
          color="primary"
          endIcon={<ArrowForwardIcon sx={{ fontSize: 14, transition: "transform 0.2s" }} />}
          onClick={() =>
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
          }
          sx={{
            fontSize: "13px",
            px: 1,
            whiteSpace: "nowrap",
            "&:hover .MuiButton-endIcon": {
              transform: "translateX(4px)",
            },
          }}
        >
          Voir mes projets
        </Button>
      </Paper>
    </motion.div>
  );
}