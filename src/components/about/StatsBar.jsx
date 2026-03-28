import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import useIsMobile from "../../hooks/useIsMobile";
import { accent, dark, darkBorder } from "../../theme/muiTheme";

const stats = [
  { value: "2", label: "Projets ETL" },
  { value: "155K+", label: "Lignes traitées" },
  { value: "34", label: "Tests" },
  { value: "5", label: "DAGs Airflow" },
];

export default function StatsBar() {
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Box
        sx={{
          display: isMobile ? "flex" : "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1.5,
          mb: 6,
          overflowX: isMobile ? "auto" : "visible",
          pb: isMobile ? 1 : 0,
          scrollSnapType: isMobile ? "x mandatory" : "none",
          /* Hide scrollbar on mobile for cleaner look */
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            style={{ flex: isMobile ? "0 0 auto" : "1" }}
          >
            <Paper
              elevation={0}
              sx={{
                minWidth: isMobile ? 140 : "auto",
                scrollSnapAlign: "start",
                p: 2.5,
                borderRadius: "14px",
                backgroundColor: dark,
                textAlign: "center",
                border: `1px solid ${darkBorder}`,
                transition: "all 0.3s ease",
                cursor: "default",
                "&:hover": {
                  borderColor: accent,
                  transform: "translateY(-2px)",
                  boxShadow: `0 4px 16px rgba(88,102,67,0.15)`,
                },
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: "1.6rem",
                  color: "primary.main",
                  lineHeight: 1,
                  mb: 0.5,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="overline"
                sx={{
                  color: "text.disabled",
                  fontSize: "10px",
                  lineHeight: 1.3,
                  display: "block",
                }}
              >
                {stat.label}
              </Typography>
            </Paper>
          </motion.div>
        ))}
      </Box>
    </motion.div>
  );
}